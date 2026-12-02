import {Link} from 'react-router-dom';
import {useEffect,useRef,useState} from 'react';
import {api,useTrainer} from '../../../trainer-portal/TrainerContext';
import UploadField from '../../../trainer-portal/UploadField';
import {ASSESSMENT_LABEL} from '../../../../shared/teaching-eligibility';
import './TrainerGovernance.css';
import useBackStep from '../../../hooks/useBackStep';

const steps=[
 {title:'Personal details',hint:'Introduce the trainer'},
 {title:'Check credentials',hint:'Verify RCBC records'},
 {title:'Teaching & access',hint:'Choose what they can do'},
 {title:'Website & consent',hint:'Control what visitors see'},
];
const listingLabels={none:'Not published',requested:'Awaiting approval',approved:'Published',returned:'Changes requested',rejected:'Not approved',suspended:'Hidden'};
const initials=name=>(name||'?').split(/\s+/).map(part=>part[0]).slice(0,2).join('').toUpperCase();
function TrainerField({label,hint,children,wide=false}){
 return <label className={'tg-field'+(wide?' tg-field-wide':'')}><span>{label}</span>{children}{hint&&<small>{hint}</small>}</label>;
}
function Choice({title,hint,checked,onChange,disabled=false}){
 return <label className={'tg-choice'+(checked?' is-checked':'')}><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)} disabled={disabled}/><span><strong>{title}</strong>{hint&&<small>{hint}</small>}</span></label>;
}
function formValues(p){
 return {...p,public_teaching_conditions:p.public_teaching_conditions||'',ttt_completion_date:p.ttt_completion_date?.slice(0,10)||'',portal_access_requested:!!p.portal_access_requested,name:p.name||'',city:p.city||'',language:p.language||'English',short_profile:p.short_profile||'',qualifications:p.qualifications||'',experience:p.experience||'',photo_url:p.photo_url||'',supporting_documents:p.supporting_documents||[],certificateEvidenceUrl:p.certificateEvidenceUrl||'',certificate_ref:p.certificate_ref||'',certified_status:p.certified_status||'pending',assessment_status:p.assessment_status||'not_assessed',assessment_result:p.assessment_result||'',independent_teaching_scope:p.independent_teaching_scope||'',healthcare_professional:p.healthcare_professional??null,teaching_allowed:!!p.teaching_allowed,teaching_permissions:p.teaching_permissions||[],portal_access_enabled:!!p.portal_access_active,listing_consent:!!p.listing_consent_at,listing_consent_at:p.listing_consent_at?new Date(p.listing_consent_at).toISOString().slice(0,10):'',listing_status:['approved','suspended'].includes(p.listing_status)?p.listing_status:'none',contact_email:p.contact_email||'',contact_phone:p.contact_phone||'',email_consent:!!p.email_consent,phone_consent:!!p.phone_consent,publish_email:!!p.publish_email,publish_phone:!!p.publish_phone,consent_note:p.consent_note||'',account_email:'',initial_password:'',comment:''};
}

export default function CertifiedTrainersAdmin({content}){
 const {state,dispatch,error,refresh}=useTrainer();
 const [editing,setEditing]=useState(null),[step,setStep]=useState(0),[query,setQuery]=useState(''),[group,setGroup]=useState('all'),[filter,setFilter]=useState('all');
 useBackStep('trainer-view', editing, setEditing, { serialize: v => v?.id || null, restore: id => ({ id }) });
 const [archiveConfirm,setArchiveConfirm]=useState(false),[archiveReason,setArchiveReason]=useState('');
 const [busy,setBusy]=useState(false),[uploads,setUploads]=useState(0),[notice,setNotice]=useState(''),[creating,setCreating]=useState(false),[withAccount,setWithAccount]=useState(false);
 const archiveHeading=useRef(null);
 const title=useRef(null),feedback=useRef(null),initial=useRef('');
 const dirty=!!editing&&JSON.stringify(editing)!==initial.current;
 useEffect(()=>{if(!dirty)return;const warn=e=>{e.preventDefault();e.returnValue='';};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn);},[dirty]);
 useEffect(()=>{if(error)feedback.current?.focus();},[error]);
 const locked=busy||uploads>0;
 const scopes=[{id:'Workshop',title:'General workshop'},{id:'Seminar',title:'General seminar'},{id:'RCBC Webinar',title:'RCBC webinar'},{id:'CT Webinar',title:'Trainer webinar'},...(content?.physicalEducation?.programmes||[]).map(p=>({id:p.id,title:p.code||p.title})),{id:'DCS-Family',title:'Standalone DCS-Family event'},{id:'DCS-TTT',title:'Standalone DCS-TTT event'}];
 const all=state.profiles.filter(p=>!p.archived_at),archived=state.profiles.filter(p=>p.archived_at);
 const needsReview=p=>p.status==='submitted'||p.certified_status==='pending'||p.healthcare_professional==null||p.listing_status==='requested';
 const profiles=(filter==='archived'?archived:all).filter(p=>(group==='all'||group===(p.healthcare_professional==null?'unknown':p.healthcare_professional?'hcp':'non-hcp'))&&(filter==='archived'||filter==='all'||filter==='review'&&needsReview(p)||filter==='published'&&p.listing_status==='approved')&&`${p.name} ${p.city} ${p.short_profile}`.toLowerCase().includes(query.toLowerCase()));
 const change=(key,value)=>setEditing(p=>({...p,[key]:value}));
 const onBusyChange=value=>setUploads(n=>n+(value?1:-1));
 function open(p){setArchiveConfirm(false);setArchiveReason('');setEditing({id:p.id});initial.current=JSON.stringify({id:p.id});setNotice('');requestAnimationFrame(()=>title.current?.focus());}
 function close(){if(!locked){setEditing(null);setArchiveConfirm(false);requestAnimationFrame(()=>title.current?.focus());}}
 async function control(p,control,value){
  setBusy(true);setNotice('');
  try{await api('/api/admin/trainer-controls',{id:p.id,control,value});await refresh();
   setNotice({website:value?p.name+' is now shown on the website.':p.name+' is hidden from the website.',signin:value?p.name+' can sign in.':p.name+' can no longer sign in.',teaching:value?p.name+' can now be assigned to events.':p.name+' can no longer be assigned to events.'}[control]);}
  catch(e){setNotice(e.message);}
  finally{setBusy(false);}
 }
 function navigate(index){setStep(index);requestAnimationFrame(()=>title.current?.focus());}
 async function save(approveProfile=false){
  setBusy(true);
  try{
   const values={...editing,teaching_permissions:editing.teaching_permissions.map(p=>({...p,modules:p.modules.map(m=>m.trim()).filter(Boolean)})),approveProfile};
   if(await dispatch({type:'ADMIN_TRAINER_SAVE',id:editing.id,values})){
    setNotice(approveProfile?'Profile approved and settings saved. The website follows the visibility settings you selected.':'Settings saved. The approved public profile text has not been replaced.');
    setEditing(null);requestAnimationFrame(()=>title.current?.focus());
   }
  }finally{setBusy(false);}
 }
 async function archiveTrainer(p){
  setBusy(true);
  try{if(await dispatch({type:'ADMIN_TRAINER_ARCHIVE',id:p.id,revision:p.revision,reason:archiveReason})){
   setNotice(p.name+' moved to Archived trainers. Website listing, portal access and teaching are off. Historical records are retained.');
   setEditing(null);setArchiveConfirm(false);setArchiveReason('');setFilter('archived');requestAnimationFrame(()=>title.current?.focus());
  }}finally{setBusy(false);}
 }
 async function restoreTrainer(p){
  if(!window.confirm('Restore '+p.name+' to Active trainers? Portal access, teaching permission and website publication will remain off until you approve them separately.'))return;
  setBusy(true);
  try{if(await dispatch({type:'ADMIN_TRAINER_RESTORE',id:p.id,revision:p.revision})){
   setNotice(p.name+' restored. Review the trainer and explicitly approve access, teaching and publication when appropriate.');
   setFilter('all');requestAnimationFrame(()=>title.current?.focus());
  }}finally{setBusy(false);}
 }
 async function create(e){
  e.preventDefault();setBusy(true);
  try{if(await dispatch({type:'ADMIN_TRAINER_CREATE',...Object.fromEntries(new FormData(e.currentTarget))})){
   setCreating(false);setWithAccount(false);setNotice('Trainer added. Choose “Manage trainer” to check their details and set permissions.');
  }}finally{setBusy(false);}
 }
 const text=(key,label,options={})=><TrainerField label={label} hint={options.hint} wide={options.wide}>{options.multiline?<textarea rows={options.rows||4} value={editing[key]} maxLength={5000} onChange={e=>change(key,e.target.value)}/>:<input type={options.type||'text'} value={editing[key]} onChange={e=>change(key,e.target.value)} maxLength={options.type==='email'?254:options.type==='password'?256:200} autoComplete={options.type==='password'?'new-password':undefined}/>}</TrainerField>;
 return <section className="tg-workspace" aria-busy={busy}>
  {!editing?<header className="tg-heading"><div><span className="tg-eyebrow">PEOPLE & TRAINING</span><h2 ref={title} tabIndex={-1}>Certified trainers</h2><p>View each trainer and choose who appears on the website, can sign in and can teach.</p></div></header>:<header className="tg-editor-heading"><button type="button" className="tg-back" disabled={locked} onClick={close}>← Back to trainers</button></header>}
  {notice&&<p className="tg-notice tg-notice-success" role="status">{notice}</p>}
  {error&&<p ref={feedback} tabIndex={-1} className="tg-notice tg-notice-error" role="alert">{error}</p>}
  {!editing&&<>
   <div className="tg-overview" aria-label="Trainer overview">{[{key:'all',label:'Active trainers',count:all.length},{key:'review',label:'Need attention',count:all.filter(needsReview).length},{key:'published',label:'Published',count:all.filter(p=>p.listing_status==='approved').length},{key:'archived',label:'Archived trainers',count:archived.length}].map(item=><button type="button" key={item.key} className={filter===item.key?'is-active':''} aria-pressed={filter===item.key} onClick={()=>setFilter(item.key)}><span>{item.label}</span><strong>{item.count}</strong></button>)}</div>
   <div className="tg-toolbar"><TrainerField label="Find a trainer"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, city or biography" type="search"/></TrainerField><TrainerField label="Background"><select value={group} onChange={e=>setGroup(e.target.value)}><option value="all">All backgrounds</option><option value="hcp">HCP — Healthcare Professional</option><option value="non-hcp">Non-HCP</option><option value="unknown">Not yet classified</option></select></TrainerField></div>
   <p className="tg-results" role="status">{profiles.length} {profiles.length===1?'trainer':'trainers'} shown</p>
   <div className="tg-grid">{profiles.map(p=><article className="tg-card" key={p.id}>
    <div className="tg-card-header"><span className="tg-avatar" aria-hidden="true">{initials(p.name)}</span><span className={'tg-badge '+(needsReview(p)?'tg-badge-amber':'')}>{p.archived_at?'Archived':p.status==='submitted'?'Profile update to review':p.healthcare_professional==null?'Check background':p.healthcare_professional?'HCP':'Non-HCP'}</span></div>
    <h3>{p.name}</h3><p className="tg-card-location">{p.city||'City not recorded'} · {ASSESSMENT_LABEL[p.assessment_status]||'Not assessed'}</p>
    <dl className="tg-card-status"><div><dt>Website</dt><dd>{p.archived_at?'Hidden':listingLabels[p.listing_status]||'Not published'}</dd></div><div><dt>Teaching</dt><dd>{p.teaching_allowed?'Approved scope':'Not approved'}</dd></div><div><dt>Portal</dt><dd>{p.portal_access_active?'Can sign in':'Access off'}</dd></div></dl>
    {p.archived_at&&<p className="tg-import-note">Archived {new Date(p.archived_at).toLocaleDateString('en-MY')}{p.archive_reason?' · '+p.archive_reason:''}</p>}{p.legacy_source_id&&<small className="tg-import-note">Existing record — check against RCBC’s records.</small>}
    {p.archived_at?<button type="button" className="tp-btn tp-btn-ghost" disabled={locked} onClick={()=>restoreTrainer(p)}>Restore trainer</button>:<button type="button" className="tp-btn tp-btn-ghost" disabled={locked} onClick={()=>open(p)}>View trainer <span aria-hidden="true">→</span></button>}
   </article>)}</div>
   {!profiles.length&&<div className="tg-empty"><h3>No matching trainers</h3><p>Try a different name or clear your filters.</p><button type="button" className="tp-btn tp-btn-ghost" onClick={()=>{setQuery('');setGroup('all');setFilter('all');}}>Clear filters</button></div>}
  </>}
  {editing&&(()=>{const p=state.profiles.find(x=>x.id===editing.id)||editing;const row=(label,value)=>value?<div key={label}><dt>{label}</dt><dd>{value}</dd></div>:null;
   const website=p.listing_status==='approved';const signIn=!!p.portal_access_active;
   return <div className="tg-view">
    <div className="tg-view-head">{p.photo_url?<img className="tg-view-photo" src={p.photo_url} alt=""/>:<span className="tg-avatar tg-view-photo" aria-hidden="true">{initials(p.name)}</span>}
     <div><span className="tg-eyebrow">TRAINER</span><h2 ref={title} tabIndex={-1}>{p.name}</h2><p>{[p.city,p.language].filter(Boolean).join(' · ')||'Location not recorded'}</p></div></div>
    <div className="tg-view-layout">
     <div className="tg-view-main">
      <section className="tg-panel"><h3>Profile</h3>
       <dl className="tg-view-list">{[row('About',p.short_profile),row('Qualifications',p.qualifications),row('Experience',p.experience),row('Teaching languages',p.language),row('Contact email',p.contact_email),row('Contact phone',p.contact_phone)]}</dl>
       {!p.short_profile&&!p.qualifications&&!p.experience&&<p className="tg-help-note">The trainer has not filled in their profile yet. They do this in the Trainer Portal.</p>}
       {p.status==='submitted'&&<p className="tg-help-note">The trainer has sent profile changes. Showing them on the website publishes the text above.</p>}
      </section>
      <section className="tg-panel"><h3>Account & records</h3>
       <dl className="tg-view-list">{[row('Account email',p.email&&!p.email.endsWith('@unclaimed.invalid')?p.email:'No account yet'),row('RCBC verification',{certified:'Verified',pending:'Waiting for approval',suspended:'Suspended'}[p.certified_status]||'Waiting for approval'),row('Certificate reference',p.certificate_ref),row('Background',p.healthcare_professional==null?'Not recorded':p.healthcare_professional?'Healthcare professional':'Non-healthcare professional'),row('Assessment',ASSESSMENT_LABEL[p.assessment_status]||'Not assessed'),row('Consent to be shown on the website',p.listing_consent_at?new Date(p.listing_consent_at).toLocaleDateString('en-MY'):'Not given yet')]}</dl>
      </section>
     </div>
     <aside className="tg-panel tg-view-actions" aria-label="What you can change">
      <h3>Settings</h3>
      <Choice title="Show on the website" hint={p.listing_consent_at?'Publishes their current profile on Certified Trainers.':"Needs the trainer’s consent first (given in their Trainer Portal profile)."} checked={website} disabled={locked} onChange={value=>control(p,'website',value)}/>
      <Choice title="Can sign in" hint="Lets them use the Trainer Portal." checked={signIn} disabled={locked} onChange={value=>control(p,'signin',value)}/>
      <Choice title="Can teach" hint="Lets admins assign them to events and workshops." checked={!!p.teaching_allowed} disabled={locked} onChange={value=>control(p,'teaching',value)}/>
      <hr/>
      {!archiveConfirm?<button type="button" className="tp-btn tp-btn-ghost tg-withdraw" disabled={locked} onClick={()=>setArchiveConfirm(true)}>Withdraw trainer</button>
       :<div className="tg-archive-confirm" role="group" aria-label="Confirm withdrawal"><p><strong>Withdraw {p.name}?</strong> They can no longer sign in, teach or appear on the website. Past activities and hours are kept, and you can restore them later.</p>
        <TrainerField label="Reason (optional)"><textarea rows={2} maxLength={2000} value={archiveReason} onChange={e=>setArchiveReason(e.target.value)}/></TrainerField>
        <div className="tg-actions"><button type="button" className="tp-btn" disabled={locked} onClick={()=>archiveTrainer(p)}>Withdraw</button><button type="button" className="tp-btn tp-btn-ghost" disabled={locked} onClick={()=>setArchiveConfirm(false)}>Cancel</button></div></div>}
     </aside>
    </div>
   </div>;})()}
 </section>;
}

