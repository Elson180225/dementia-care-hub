import {useEffect,useRef,useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {api,useTrainer} from '../../trainer-portal/TrainerContext';
import {columns,parseRegistryCsv,registryCsv,fieldLabels,requiredFields} from '../../../shared/dcs-registry.js';
import {workbookCsv} from '../../../shared/workbook-import.js';
import {dcsProgrammes} from '../../../shared/programme-intakes.js';
import UploadField from '../../trainer-portal/UploadField';
import './DcsRegistry.css';
const endpoint='/api/admin/dcs-registry';
const blank=()=>({...Object.fromEntries(columns.map(k=>[k,k==='status'?'attended':''])),evidence_files:[]});
const editorGroups={
 identity:['participant_key','name','email'],
 programme:['programme','intake','status','completion_date','activity_id'],
 training:['training_location','attendance_date','organiser','source_reference','assessment_reference','evidence_reference'],
 certificate:['certificate_ref','issued_at','issuer'],
};
const tabLabels={records:'Find records',add:'Add or edit',review:'Public approval queue',import:'Import spreadsheet',advanced:'Copy old certificate'};
// Plain-language help shown under the add/edit fields.
const fieldHints={
 participant_key:'A unique ID you choose for this person, e.g. kch-2026-001. Letters, numbers and hyphens only; it cannot be changed later.',
 email:'Private. Never shown on the website.',
 intake:'The batch name, e.g. Batch 3 or 2026-05.',
 training_location:'The town or city, e.g. Kuching. Public search matches this exactly.',
 organiser:'Who ran the training, e.g. RCBC or ADFM.',
 source_reference:'Where this record comes from, e.g. Batch 3 attendance register. Private.',
 assessment_reference:'Optional, private. You can paste a link, e.g. a Google Drive folder.',
 evidence_reference:'Optional, private. A short note or a link. Attach photos or PDFs below.',
 certificate_ref:'Exactly as printed on the certificate.',
};
// What each spreadsheet column means, shown on the Import tab.
const importGuide=[
 ['participant_key','Yes','kch-2026-001','A unique ID per person. Reuse it when the same person attends another programme.'],
 ['name','Yes','Siti Aminah binti Ali','Full name as on the certificate.'],
 ['email','No','siti@example.com','Private.'],
 ['programme','Yes','DCS-Family','One of: DCS-Family, DCS-TTT, DCS-Careworker.'],
 ['intake','Yes','Batch 3',''],
 ['training_location','Yes','Kuching',''],
 ['attendance_date','Yes','2026-05-16','Year-month-day.'],
 ['activity_id','No','','Leave blank.'],
 ['organiser','Yes','RCBC',''],
 ['source_reference','Yes','Batch 3 attendance register','Private.'],
 ['assessment_reference','No','',''],
 ['evidence_reference','No','',''],
 ['status','Yes','completed','attended or completed.'],
 ['completion_date','If completed','2026-05-16',''],
 ['certificate_ref','No','DCSF-0001','Only if a certificate was issued.'],
 ['issued_at','If certificate','2026-05-20',''],
 ['issuer','If certificate','RCBC',''],
];
const statusLabel=s=>({attended:'Attended',completed:'Completed'})[s]||s;
// Show text with any web links turned into clickable links (opened in a new tab).
function LinkText({text}) {
 if(!text)return 'None';
 return String(text).split(/(https?:\/\/[^\s]+)/g).map((part,i)=>/^https?:\/\//.test(part)?<a key={i} href={part} target="_blank" rel="noopener noreferrer">{part}</a>:part);
}
function download(csv,name) {const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function reviewSummary(r) {
 if(r.verified&&r.public_consent&&r.approved_public_display)return <span className="dcs-badge is-live">On website</span>;
 const missing=[!r.verified&&'verification',!r.public_consent&&'consent',!r.approved_public_display&&'approval'].filter(Boolean);
 return <><span className="dcs-badge">Hidden</span><small className="dcs-muted">Needs {missing.join(', ')}</small></>;
}
export default function DcsRegistry() {
 const [params,setParams]=useSearchParams();
 const initialTab=params.get('tab');
 const [tab,setTab]=useState(()=>(initialTab&&tabLabels[initialTab]?initialTab:'records'));
 useEffect(()=>{const next=params.get('tab');if(next&&tabLabels[next])setTab(next);},[params]);
 const [data,setData]=useState({rows:[],total:0}),[filters,setFilters]=useState({q:'',programme:'',status:'',location:'',year:''}),[page,setPage]=useState(1),[revision,setRevision]=useState(0);
 const [form,setForm]=useState(blank),[id,setId]=useState(null),[version,setVersion]=useState(null),[review,setReview]=useState(null),[rows,setRows]=useState(null),[preview,setPreview]=useState(null),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[legacy,setLegacy]=useState({legacyId:'',participant_key:'',intake:'',training_location:'',attendance_date:'',activity_id:'',organiser:'',source_reference:'',assessment_reference:'',evidence_reference:''});
 const {state}=useTrainer();
 const [showEditor,setShowEditor]=useState(tab==='add');
 const [showCertificate,setShowCertificate]=useState(false);
 const [fileKey,setFileKey]=useState(0),[fileName,setFileName]=useState(''),[uploading,setUploading]=useState(false);
 const editorHeading=useRef(null),reviewHeading=useRef(null),feedback=useRef(null);
 const [programmeOptions,setProgrammeOptions]=useState([]);
 useEffect(()=>{
   let active=true;
   api('/api/admin/learn-events-content').then(content=>{
     if(active)setProgrammeOptions((content.physicalEducation?.programmes||[]).map(programme=>programme.code).filter(Boolean));
   }).catch(()=>{});
   return ()=>{active=false;};
 },[]);
 useEffect(()=>{if(showEditor)editorHeading.current?.focus();},[showEditor,id]);
 useEffect(()=>{if(review)reviewHeading.current?.focus();},[review?.id]);
 useEffect(()=>{if(error||notice)feedback.current?.focus();},[error,notice]);
 function selectTab(next) {
   setTab(next);
   setParams(next==='records'?{}:{tab:next},{replace:true});
   // Edit and + Programme fill the form before switching here, so never blank it in this step.
   if(next==='add')setShowEditor(true);
   if(next!=='add')setShowEditor(false);
   if(next==='review'){setPage(1);setReview(null);}
 }
 function startRecord(person){
   setId(null);setVersion(null);setReview(null);setShowCertificate(false);
   setForm({...blank(),...(person&&{participant_key:person.participant_key,name:person.name,email:person.email||''})});
   setShowEditor(true);selectTab('add');editorHeading.current?.focus();
 }
 // Only search by year once a full 4-digit year has been typed.
 const searchFilters={...filters,year:/^\d{4}$/.test(filters.year||'')?filters.year:''};
 const listQuery=new URLSearchParams({...searchFilters,page,...(tab==='review'?{pending:'1'}:{})});
 useEffect(()=>{let active=true;setError('');api(endpoint+'?'+listQuery).then(v=>{if(active)setData(v);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[filters,page,revision,tab]);
 async function run(fn) {setBusy(true);setError('');setNotice('');try{await fn();}catch(e){setError(e.message);}finally{setBusy(false);}}
 function refresh(message){setNotice(message);setRevision(v=>v+1);}
 function edit(r){setShowEditor(true);setShowCertificate(Boolean(r.certificate_ref||r.issued_at||r.issuer));setId(r.id);setVersion(r.updated_at);setForm({...Object.fromEntries(columns.map(k=>[k,r[k]==null?'':String(r[k]).slice(0,k.endsWith('_date')||k==='issued_at'?10:undefined)])),evidence_files:Array.isArray(r.evidence_files)?r.evidence_files:[]});setReview(null);selectTab('add');}
 // Switch tab first: switching to the queue clears any open review, so the
 // review must be opened after it (otherwise the Review button does nothing).
 function openReview(r){setShowEditor(false);selectTab('review');setReview({...r,consent_note:r.consent_note||''});}
 const renderField=(key)=>{
  const update=e=>setForm({...form,[key]:e.target.value});
  const programmeCodes=dcsProgrammes.map(p=>p.code);
  return <label key={key}>
   {key==='activity_id'?'Link to an event (optional)':fieldLabels[key]}{requiredFields.includes(key)&&' *'}
   {key==='programme'?<select required value={form.programme} onChange={update}><option value="">Choose a programme</option>{programmeCodes.map(code=><option key={code} value={code}>{code}</option>)}{form.programme&&!programmeCodes.includes(form.programme)&&<option value={form.programme}>{form.programme} (old value)</option>}</select>
   :key==='status'?<select value={form[key]} onChange={update}><option value="attended">Attended</option><option value="completed">Completed</option></select>
   :key==='activity_id'?<select value={form[key]} onChange={update}><option value="">No linked event</option>{form[key]&&!state.activities.some(a=>a.id===form[key])&&<option value={form[key]}>Previously linked event</option>}{state.activities.map(a=><option key={a.id} value={a.id}>{a.title} · {a.date?.slice(0,10)}</option>)}</select>
   :<input disabled={key==='participant_key'&&!!id} list={key==='programme'?'registry-programmes':undefined} type={key.endsWith('_date')||key==='issued_at'?'date':key==='email'?'email':'text'} required={requiredFields.includes(key)||(key==='completion_date'&&form.status==='completed')} value={form[key]} onChange={update}/>}
   {fieldHints[key]&&<small className="dcs-field-hint">{fieldHints[key]}</small>}
  </label>;
 };
 // Bulk approval (Public approval queue): only rows on the current page can be selected.
 const [selected,setSelected]=useState([]),[bulkNote,setBulkNote]=useState(''),[bulkConfirmed,setBulkConfirmed]=useState(false);
 const pageIds=data.rows.map(r=>r.id),chosen=selected.filter(v=>pageIds.includes(v)),allChosen=pageIds.length>0&&chosen.length===pageIds.length;
 const toggleRow=rowId=>setSelected(chosen.includes(rowId)?chosen.filter(v=>v!==rowId):[...chosen,rowId]);
 function approveSelected(){
  if(!chosen.length)return;
  if(!window.confirm(`Show ${chosen.length} selected ${chosen.length===1?'record':'records'} on the public register?`))return;
  run(async()=>{
   const expected=Object.fromEntries(data.rows.filter(r=>chosen.includes(r.id)).map(r=>[r.id,r.updated_at]));
   const result=await api(endpoint,{action:'bulk-review',ids:chosen,expected,consent_note:bulkNote,confirmed:bulkConfirmed});
   setSelected([]);setBulkNote('');setBulkConfirmed(false);
   refresh(`${result.approved} ${result.approved===1?'record':'records'} approved for public display.`);
  });
 }
 const bulkPanel=tab==='review'&&data.rows.length>0&&<div className="dcs-bulk-panel">
  <h3>Approve several at once</h3>
  <p className="dcs-help">Tick the people above who are checked and have consented, then approve them together. Anyone not ticked stays hidden.</p>
  <p role="status"><strong>{chosen.length}</strong> selected on this page</p>
  <label>Consent evidence note (applies to every selected record)<textarea maxLength={2000} value={bulkNote} placeholder="e.g. Consent given on the DCS-Family Batch 3 registration form, 16 May 2026" onChange={e=>setBulkNote(e.target.value)}/></label>
  <label className="dcs-bulk-confirm"><input type="checkbox" checked={bulkConfirmed} onChange={e=>setBulkConfirmed(e.target.checked)}/> I confirm every selected record is checked against RCBC attendance / certificate evidence, and each person consented to appear on the public register.</label>
  <button type="button" className="dcs-primary" disabled={busy||!chosen.length||!bulkNote.trim()||!bulkConfirmed} onClick={approveSelected}>Approve {chosen.length||''} selected for public display</button>
 </div>;
 const registryTable=<><p role="status" className="dcs-count">{data.total} {data.total===1?'record':'records'}{tab==='review'?' waiting for approval':' found'}</p><div className="dcs-table"><table><thead><tr>{tab==='review'&&<th><input type="checkbox" aria-label="Select all records on this page" checked={allChosen} onChange={()=>setSelected(allChosen?[]:pageIds)}/></th>}<th>Participant</th><th>Programme / intake</th><th>Training / certificate</th><th>Review status</th><th>Actions</th></tr></thead><tbody>{data.rows.map(r=><tr key={r.id}>{tab==='review'&&<td><input type="checkbox" aria-label={'Select '+r.name+' '+r.programme} checked={chosen.includes(r.id)} onChange={()=>toggleRow(r.id)}/></td>}<td><strong>{r.name}</strong><small className="dcs-muted">{r.participant_key}{r.email&&<><br/>{r.email}</>}</small></td><td>{r.programme} · {r.intake}<small className="dcs-muted">{r.training_location} · {r.attendance_date}</small></td><td>{statusLabel(r.status)}<small className="dcs-muted">{r.certificate_ref?'Certificate '+r.certificate_ref:'No certificate yet'}{Array.isArray(r.evidence_files)&&r.evidence_files.length>0&&<><br/>📎 {r.evidence_files.length} evidence {r.evidence_files.length===1?'file':'files'}</>}</small></td><td>{reviewSummary(r)}</td><td className="dcs-row-actions"><button type="button" disabled={busy} onClick={()=>edit(r)}>Edit</button><button type="button" disabled={busy} className={tab==='review'?'dcs-primary':'dcs-secondary'} onClick={()=>openReview(r)}>Review</button><button type="button" disabled={busy} onClick={()=>startRecord(r)} title="Add another programme for this person">+ Programme</button></td></tr>)}</tbody></table></div>{!data.rows.length&&<p>{tab==='review'?'No records waiting for approval.':'No records found.'}</p>}<nav aria-label="Registry pages"><button type="button" disabled={busy||page===1} onClick={()=>setPage(page-1)}>Previous</button> Page {page} <button type="button" disabled={busy||page*20>=data.total} onClick={()=>setPage(page+1)}>Next</button></nav></>;
 return <section className="dcs-admin"><h1>DCS Training & Certification Registry</h1>
 <ol className="dcs-howto" aria-label="How the registry works">
  <li><strong>Add people</strong><span>Import a spreadsheet, or add one person at a time. New records are hidden.</span></li>
  <li><strong>Approve for the website</strong><span>In the Public approval queue, confirm each person is checked and consented.</span></li>
  <li><strong>Public can search and verify</strong><span>Approved people appear on the public register and certificate check.</span></li>
 </ol>
 {error&&tab!=='import'&&<p ref={feedback} tabIndex={-1} role="alert" className="dcs-error">{error}</p>}{notice&&<p ref={feedback} tabIndex={-1} role="status" className="dcs-notice">{notice}</p>}
 <nav className="dcs-tabs" aria-label="Registry tasks">{Object.entries(tabLabels).map(([key,label])=><button key={key} type="button" className={tab===key?'is-active':''} aria-current={tab===key?'page':undefined} onClick={()=>{if(key==='add'&&!showEditor){setId(null);setVersion(null);setShowCertificate(false);setForm(blank());}selectTab(key);}}>{label}</button>)}</nav>

 {(tab==='records'||tab==='review')&&<fieldset disabled={busy} className="dcs-panel"><legend>{tab==='review'?'Records awaiting public approval':'Search and export'}</legend>
  {tab==='review'&&<p className="dcs-help">Only records that still need verification, consent evidence, or website approval appear here. Complete all three steps on Review before a name appears on the public register.</p>}
  <div className="dcs-fields">{['q','programme','location','year'].map(k=><label key={k}>{({q:'Name or certificate number',programme:'Programme',location:'Exact training location',year:'Attendance year'})[k]}{k==='year'?<><input value={filters.year} inputMode="numeric" maxLength={4} placeholder="e.g. 2026" aria-describedby="dcs-year-hint" onChange={e=>{setPage(1);setFilters({...filters,year:e.target.value.replace(/\D/g,'').slice(0,4)});}}/><small id="dcs-year-hint" className="dcs-field-hint">{filters.year&&filters.year.length<4?'Type all 4 digits, for example 2026.':'4-digit year, or leave blank for all years.'}</small></>:k==='programme'?<select value={filters.programme} onChange={e=>{setPage(1);setFilters({...filters,programme:e.target.value});}}><option value="">All programmes</option>{dcsProgrammes.map(p=><option key={p.id} value={p.code}>{p.code}</option>)}</select>:<input value={filters[k]} onChange={e=>{setPage(1);setFilters({...filters,[k]:e.target.value});}}/>}</label>)}{tab==='records'&&<label>Status<select value={filters.status} onChange={e=>{setPage(1);setFilters({...filters,status:e.target.value});}}><option value="">All</option><option value="attended">Attended</option><option value="completed">Completed</option></select></label>}</div>
  {tab==='records'&&<button type="button" onClick={()=>run(async()=>download((await api(endpoint+'?'+listQuery+'&export=csv')).csv,'dcs-registry.csv'))}>Export filtered CSV (private data)</button>}
  {registryTable}
  {bulkPanel}
  {tab==='records'&&<div className="tp-actions"><button type="button" disabled={busy} onClick={()=>startRecord()}>Add programme record</button></div>}
 </fieldset>}

 {tab==='add'&&(showEditor?<form className="dcs-panel" onSubmit={e=>{e.preventDefault();run(async()=>{await api(endpoint,{action:id?'edit':'create',id,expected_updated_at:version,record:form});setShowEditor(false);selectTab('review');refresh('Record saved. Open the Public approval queue to verify consent before publishing.');});}}>
  <fieldset disabled={busy}>
   <legend ref={editorHeading} tabIndex={-1}>{id?'Edit programme record':'Add programme record'}</legend>
   <p className="dcs-help">{id?'Changing the participant’s name or email updates all their programme records and clears their public approvals.':'For a returning participant, search under Find records and choose Add programme. Match identity using RCBC records.'}</p>
   <datalist id="registry-programmes">{[...new Set(programmeOptions)].map(code=><option key={code} value={code}/>)}</datalist>
   <fieldset className="dcs-subfieldset"><legend>1. Participant</legend><div className="dcs-fields">{editorGroups.identity.map(renderField)}</div></fieldset>
   <fieldset className="dcs-subfieldset"><legend>2. Programme & status</legend><div className="dcs-fields">{editorGroups.programme.filter(key=>key!=='completion_date'||(form.status==='completed'||form.completion_date)).map(renderField)}</div></fieldset>
   <fieldset className="dcs-subfieldset"><legend>3. Training evidence (admin only)</legend><div className="dcs-fields">{editorGroups.training.map(renderField)}</div><div className="dcs-evidence-upload"><UploadField label="Evidence files (private)" kind="document" multiple value={form.evidence_files||[]} onChange={files=>setForm({...form,evidence_files:files.slice(0,5)})} onBusyChange={setUploading} disabled={busy||(form.evidence_files||[]).length>=5} help="Attendance sheet, assessment form or a photo of the certificate. Images or PDF, up to 5 files. Only admins can open them; they never appear on the website."/>{(form.evidence_files||[]).length>=5&&<small className="dcs-field-hint">Maximum of 5 files reached. Remove one to add another.</small>}</div></fieldset>
   {showCertificate&&<fieldset className="dcs-subfieldset"><legend>4. Certificate (if completed)</legend><div className="dcs-fields">{editorGroups.certificate.map(renderField)}</div></fieldset>}
   <div className="tp-actions">{form.status==='completed'&&!showCertificate&&<button type="button" onClick={()=>setShowCertificate(true)}>Add certificate details</button>}<button type="submit" disabled={uploading}>{uploading?'Uploading…':'Save record'}</button><button type="button" onClick={()=>{setShowEditor(false);selectTab('records');}}>Cancel</button></div>
  </fieldset>
 </form>:<div className="dcs-panel"><p className="dcs-help">Add a new participant record or search under Find records and choose Edit.</p><button type="button" disabled={busy} onClick={()=>startRecord()}>Start new programme record</button></div>)}

 {tab==='review'&&review&&<form className="dcs-panel dcs-review-panel" onSubmit={e=>{e.preventDefault();run(async()=>{await api(endpoint,{action:'review',id:review.id,expected_updated_at:review.updated_at,verified:review.verified,public_consent:review.public_consent,approved_public_display:review.approved_public_display,consent_note:review.consent_note});setReview(null);refresh('Review saved. Public listing requires all three choices and consent evidence.');});}}>
  <fieldset disabled={busy}><legend ref={reviewHeading} tabIndex={-1}>Approve public listing — {review.name} · {review.programme}</legend>
   <ol className="dcs-review-steps">
    <li><label><input type="checkbox" checked={review.verified} onChange={e=>setReview({...review,verified:e.target.checked})}/> Checked against RCBC attendance / certificate evidence</label></li>
    <li><label><input type="checkbox" checked={review.public_consent} onChange={e=>setReview({...review,public_consent:e.target.checked})}/> Participant consented to appear on the public register</label></li>
    <li><label><input type="checkbox" checked={review.approved_public_display} onChange={e=>setReview({...review,approved_public_display:e.target.checked})}/> Approve website display of name, programme, location, date and certificate number</label></li>
   </ol>
   <p><strong>Public preview:</strong> {review.name} · {review.programme} · {review.training_location} · {review.attendance_date} · {review.certificate_ref||'No certificate issued yet'}</p>
   <div className="dcs-help dcs-private-refs"><strong>Private references (admin only)</strong><ul><li>Organiser: {review.organiser}</li><li>Source: <LinkText text={review.source_reference}/></li><li>Assessment: <LinkText text={review.assessment_reference}/></li><li>Evidence: <LinkText text={review.evidence_reference}/></li><li>Evidence files: {Array.isArray(review.evidence_files)&&review.evidence_files.length?review.evidence_files.map((f,i)=><span key={f}>{i>0&&', '}<a href={f} target="_blank" rel="noopener noreferrer">File {i+1}</a></span>):'None'}</li></ul></div>
   <label>Consent evidence note<textarea maxLength={2000} required={review.public_consent} value={review.consent_note} onChange={e=>setReview({...review,consent_note:e.target.value})}/></label>
   <div className="tp-actions"><button type="submit">Save review</button><button type="button" onClick={()=>setReview(null)}>Cancel</button></div>
  </fieldset>
 </form>}

 {tab==='import'&&<fieldset disabled={busy} id="registry-import" className="dcs-panel"><legend>Import a spreadsheet</legend>
  <ol className="dcs-steps">
   <li>Download the template. It has the column headings only.</li>
   <li>Fill in one row per person per programme (see the column guide).</li>
   <li>Save it as CSV UTF-8 or Excel (.xlsx), up to 500 rows.</li>
   <li>Choose the file below and check the preview.</li>
   <li>Click Import. New records stay hidden until you approve them.</li>
  </ol>
  <div className="tp-actions"><button type="button" onClick={()=>download(registryCsv([]),'dcs-registry-template.csv')}>Download template</button></div>
  <details className="dcs-guide"><summary>Column guide</summary><div className="dcs-table"><table><thead><tr><th>Column</th><th>Required</th><th>Example</th><th>Notes</th></tr></thead><tbody>{importGuide.map(([k,required,example,note])=><tr key={k}><td><code>{k}</code><small className="dcs-muted">{fieldLabels[k]}</small></td><td>{required}</td><td>{example}</td><td>{note}</td></tr>)}</tbody></table></div></details>
  <label>Choose CSV or Excel file<input key={fileKey} type="file" accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={e=>{const f=e.target.files[0];setRows(null);setPreview(null);if(!f)return;setFileName(f.name);run(async()=>{if(f.size>1000000)throw new Error('This file is larger than 1 MB. Split it into smaller files.');const parsed=parseRegistryCsv(f.name.toLowerCase().endsWith('.xlsx')?await workbookCsv(await f.arrayBuffer()):await f.text());setRows(parsed);setPreview(await api(endpoint,{action:'preview',rows:parsed}));}).finally(()=>setFileKey(k=>k+1));}}/></label>
  {busy&&<p role="status" className="dcs-muted">Checking {fileName}…</p>}
  {error&&<p role="alert" className="dcs-error">Could not read {fileName||'the file'}: {error}</p>}
  {preview&&(()=>{
   const codes=dcsProgrammes.map(p=>p.code);
   const problem=r=>r.error||(r.record&&!codes.includes(r.record.programme)?`Programme must be one of: ${codes.join(', ')}`:'');
   const ready=preview.valid&&preview.preview.every(r=>!problem(r));
   const count=preview.preview.length;
   return <div className="dcs-preview">
    <p className={ready?'dcs-notice':'dcs-error'}>{ready?`${count} ${count===1?'row is':'rows are'} ready to import from ${fileName}. They will be hidden until approved.`:`Some rows in ${fileName} need fixing. Correct them in your spreadsheet, save, and choose the file again.`}</p>
    <div className="dcs-table"><table><thead><tr><th>Row</th><th>Name</th><th>Programme</th><th>Location</th><th>Result</th></tr></thead><tbody>{preview.preview.map(r=><tr key={r.row}><td>{r.row}</td><td>{r.record?.name||'—'}</td><td>{r.record?.programme||'—'}</td><td>{r.record?.training_location||'—'}</td><td>{problem(r)?<span className="dcs-row-error">✗ {problem(r)}</span>:<span className="dcs-row-ok">✓ Ready</span>}</td></tr>)}</tbody></table></div>
    <div className="tp-actions"><button type="button" className="dcs-primary" disabled={!ready} onClick={()=>run(async()=>{const result=await api(endpoint,{action:'commit',rows});setPreview(null);setRows(null);setFileName('');refresh(`${result.added} ${result.added===1?'record':'records'} imported and hidden. Approve them in the Public approval queue.`);selectTab('review');})}>Import {count} {count===1?'record':'records'}</button><button type="button" onClick={()=>{setPreview(null);setRows(null);setFileName('');}}>Choose a different file</button></div>
   </div>;
  })()}
 </fieldset>}

 {tab==='advanced'&&<form className="dcs-panel" onSubmit={e=>{e.preventDefault();run(async()=>{await api(endpoint,{action:'backfill',...legacy});refresh('Legacy certificate copied as unapproved; original preserved.');});}}><fieldset disabled={busy}><legend>Copy an old certificate into the registry</legend><p className="dcs-help">Only for certificates issued before this registry existed (stored under Content &amp; Resources → DCS certificates). Enter the old certificate's ID and the training details. The copy arrives hidden: verification and public consent are never copied, so approve it in the Public approval queue afterwards.</p>{Object.keys(legacy).map(k=><label key={k}>{fieldLabels[k]}<input type={k==='attendance_date'?'date':'text'} required={!['activity_id','assessment_reference','evidence_reference'].includes(k)} value={legacy[k]} onChange={e=>setLegacy({...legacy,[k]:e.target.value})}/></label>)}<button type="submit">Copy certificate (hidden)</button></fieldset></form>}
 </section>;
}
