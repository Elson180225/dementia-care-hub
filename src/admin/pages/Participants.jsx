import {  useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../trainer-portal/TrainerContext';
import { parseParticipantCsv, validateParticipants } from '../../../shared/participants';
import './Participants.css';
import EventRegistrationAdmin from './EventRegistrationAdmin';
import ParticipantEventPicker from './ParticipantEventPicker';
import {eventDateTime} from '../../../shared/event-dates';
import useBackStep from '../../hooks/useBackStep';

export default function Participants() {
  const [params,setParams] = useSearchParams(); const activityId = params.get('activity') || '';
  const [events,setEvents] = useState([]), [data,setData] = useState(null), [csv,setCsv] = useState(null);
  const [mapping,setMapping] = useState({name:'',email:'',phone:'',notes:''}), [filename,setFilename] = useState('');
  const [error,setError] = useState(''), [notice,setNotice] = useState(''), [busy,setBusy] = useState(false);
  const [query,setQuery] = useState(''), [selected,setSelected] = useState([]), [subject,setSubject] = useState(''), [message,setMessage] = useState('');
  const [confirm,setConfirm] = useState(false);
  const [view,setView] = useState('participants');
  useBackStep('participants-view', view, setView, { empty: 'participants' });
  const [undo,setUndo] = useState(null);
  const [page,setPage] = useState(1);
  const endpoint = '/api/admin/participants?activity=' + activityId;
  useEffect(() => { api('/api/admin/participants').then(setEvents).catch(e=>setError(e.message)); },[]);
  useEffect(() => {
    let active = true;
    setData(null);setCsv(null);setSelected([]);setConfirm(false);setError('');setNotice('');setPage(1);setQuery('');setUndo(null);
    if (activityId) api('/api/admin/participants?activity='+activityId).then(result=>{
      if (!active) return;
      setData(result);setSubject('Reminder: '+result.activity.title);
      setMessage(`You registered for ${result.activity.title}.\n\nDate: ${eventDateTime(result.activity.starts_at)} (Malaysia time)\nVenue: ${result.activity.venue || 'Please refer to the organiser’s instructions.'}\n\nWe look forward to seeing you.\nRCBC`);
    }).catch(e=>{if(active)setError(e.message);});
    return ()=>{active=false;};
  },[activityId]);
  async function run(action) {
    setBusy(true);setError('');setNotice('');
    try { await action();setData(await api(endpoint)); } catch(e){setError(e.message);} finally{setBusy(false);}
  }
  function removeParticipant(participant){
    if(!window.confirm('Remove '+participant.name+' from '+data.activity.title+'? They will move to History, where you can restore them. Payment and confirmation records are retained. This does not issue a refund.'))return;
    run(async()=>{await api(endpoint,{action:'status',id:participant.id,status:'cancelled'});setSelected(ids=>ids.filter(id=>id!==participant.id));setConfirm(false);setUndo(participant);setNotice('');});
  }
  function restoreParticipant(participant){
    run(async()=>{await api(endpoint,{action:'status',id:participant.id,status:'registered'});setUndo(null);setNotice(participant.name+' restored to the participant list.');});
  }
  async function readFile(file) {
    setError('');setCsv(null);setNotice('');
    try {
      if (!file) return;
      if (!file.name.toLowerCase().endsWith('.csv') || file.size > 80000) throw new Error('Choose a CSV file under 80 KB (up to 500 rows).');
      const parsed = parseParticipantCsv(await file.text());setCsv(parsed);setFilename(file.name);
      setMapping(Object.fromEntries(['name','email','phone','notes'].map(field=>[field,String(parsed.headers.findIndex(h=>field==='name'?/name|nama/i.test(h):field==='email'?/email|e-mail|emel/i.test(h):field==='phone'?/phone|telephone|contact number|telefon/i.test(h):/notes|question|soalan|catatan/i.test(h)))])));
    } catch(e){setError(e.message);}
  }
  const preview = csv ? validateParticipants(csv.rows.map(row=>Object.fromEntries(['name','email','phone','notes'].map(field=>[field,row[Number(mapping[field])] || '']))), data?.participants||[]) : [];
  const valid = preview.filter(row=>!row.error);
  const active = data?.participants.filter(p=>p.status==='registered'&&p.registration_state==='confirmed') || [];
  const removed = data?.participants.filter(p=>p.status==='cancelled') || [];
  const filtered = active.filter(p=>`${p.name} ${p.email} ${p.phone}`.toLowerCase().includes(query.toLowerCase()));
  const totalPages = Math.max(1,Math.ceil(filtered.length/15));
  const currentPage = Math.min(page,totalPages);
  const visible = filtered.slice((currentPage-1)*15,currentPage*15);
  return <section className="participants-workspace" aria-busy={busy}>
    <header className="pm-heading"><div><span className="pm-eyebrow">EVENTS</span><h1>Event registrations & participants</h1><p>Import registrations from Google Forms, manage the participant list and send reminders.</p></div></header>
    <ParticipantEventPicker events={events} activityId={activityId} groupId={params.get('programme')||''} busy={busy} onChoose={(programme,activity)=>setParams({programme,...(activity?{activity}:{})})}/>
    {!activityId&&<div className="pm-empty"><h2>Select an intake to manage registrations</h2><p>Choose a programme above, then open its dated intake. Standalone webinars and unlinked historical activities remain under Webinars &amp; other events.</p></div>}
    {error && <p className="pm-alert pm-alert-error" role="alert">{error}</p>}{notice && <p className="pm-alert pm-alert-success" role="status">{notice}</p>}
    {undo&&<div className="pm-alert pm-alert-success"><span role="status">{undo.name} moved to History.</span> <button type="button" className="tp-btn tp-btn-ghost" disabled={busy} onClick={()=>restoreParticipant(undo)}>Undo removal</button></div>}
    {busy && <p className="pm-alert" role="status">Working on your request. Please keep this page open…</p>}
    {activityId && !data && !error && <p role="status">Loading participants…</p>}
    {data && <>
      <div className="pm-event-heading"><h2>{data.activity.title}</h2><p>{eventDateTime(data.activity.starts_at)} · Malaysia time · {data.activity.venue || 'Venue to be confirmed'}</p></div>
      {data.capacitySummary?.duplicatePhones>0&&<p className="pm-alert pm-alert-error" role="alert">{data.capacitySummary.duplicatePhones} legacy registrations share a phone number. These older records have been preserved. Review them with RCBC and remove incorrect entries into History; new duplicate phones are blocked.</p>}{data.capacitySummary?.exceeded>0&&<p className="pm-alert pm-alert-error" role="alert"><strong>Planned capacity exceeded by {data.capacitySummary.exceeded}.</strong> {data.capacitySummary.confirmed} confirmed participants / {data.capacitySummary.capacity} planned places. Registration stays open. Remove participants if needed; removed records remain in History.</p>}<div className="pm-stats"><article><span>Active participants</span><strong>{active.length}</strong><small>{removed.length} in History</small></article><article><span>Ready for a reminder</span><strong>{active.length}</strong><small>Confirmed participants only</small></article><article><span>Last import</span><strong className="pm-date">{data.imports[0] ? new Date(data.imports[0].imported_at).toLocaleDateString('en-MY') : 'Not imported yet'}</strong><small>{data.imports[0]?.filename || 'Upload your first response file'}</small></article></div>
      <nav className="pm-tabs" aria-label="Participant management sections">{[['participants','Participant list'],['review','Registration review'],['import','Import registrations'],['reminders','Send a reminder'],['history','Activity history']].map(([key,label])=><button type="button" key={key} aria-current={view===key?'page':undefined} disabled={busy} onClick={()=>setView(key)}>{label}{key==='participants' && <span>{active.length}</span>}</button>)}</nav>
      {view==='review'&&<EventRegistrationAdmin key={activityId} activityId={activityId} onUpdated={async()=>setData(await api(endpoint))} />}
      <div hidden={view!=='import'}>
      <fieldset disabled={busy}><legend>Import registrations</legend><a download="participant-import-template.csv" href={"data:text/csv;charset=utf-8,"+encodeURIComponent(["Name,Email,Phone,Questions / notes","Example participant,participant@example.com,0123456789,Please share accessibility requirements",""].join(String.fromCharCode(13,10)))}>Download CSV template</a><p>Include a questions / notes field in the external form and export it with responses. Shared family emails are allowed; each participant needs a unique WhatsApp phone number. Free imports confirm automatically; paid imports need payment verification and confirmation.</p><p>Bring registrations from Google Forms into this workshop. Existing participants and cancellation statuses stay unchanged.</p><details className="pm-help"><summary>How do I download my Google Form responses?</summary><ol><li>Open the form and select <strong>Responses → View in Sheets</strong>.</li><li>In Sheets, select <strong>File → Download → Comma-separated values (.csv)</strong>.</li><li>Choose the file below, match the columns, then review before importing.</li></ol></details>
        <div className="pm-upload"><span aria-hidden="true">↥</span><label htmlFor="participant-csv">Choose your response file</label><p id="pm-upload-help">CSV only · Up to 500 rows · Under 80 KB</p><input id="participant-csv" aria-describedby="pm-upload-help" type="file" accept=".csv,text/csv" onChange={e=>readFile(e.target.files[0])}/></div>
        {csv && <><p>{filename} · {csv.rows.length} rows. Match the columns below.</p>{['name','email','phone','notes'].map(field=><label key={field} style={{display:'block',margin:'12px 0'}}>{field === 'notes'?'Questions / notes (optional)':field === 'phone'?'WhatsApp phone (required)':field === 'name'?'Name (required)':'Email (required)'} <select value={mapping[field]} onChange={e=>setMapping({...mapping,[field]:e.target.value})}><option value="-1">Not mapped</option>{csv.headers.map((header,i)=><option key={i} value={i}>{header}</option>)}</select></label>)}
          <p>{valid.length} valid rows; {preview.length-valid.length} invalid or duplicate-phone rows excluded. Shared emails are allowed. A different WhatsApp number is required for each participant. Add a questions/notes field to your Google Form and map it here.</p>
          <div style={{overflowX:'auto',maxHeight:300}}><table className="tp-table"><thead><tr><th>CSV row</th><th>Name</th><th>Email</th><th>Phone</th><th>Validation</th></tr></thead><tbody>{preview.map(p=><tr key={p.row}><td>{p.row}</td><td>{p.name}</td><td>{p.email}</td><td>{p.phone}</td><td>{p.error || p.warning || 'Ready'}</td></tr>)}</tbody></table></div>
          <button className="tp-btn" disabled={!valid.length || mapping.name===mapping.email} onClick={()=>run(async()=>{const result=await api(endpoint,{action:'import',filename,rows:valid.map(({name,email,phone,notes})=>({name,email,phone,notes}))});setNotice(`${result.added} added; ${result.skipped} duplicate-phone registrations skipped.`);setCsv(null);})}>Confirm import of {valid.length} valid rows</button>
        </>}
      </fieldset>
      </div><div hidden={view!=='participants'}>
      <fieldset disabled={busy}><legend>Confirmed participant list</legend><p>Record actual attendance separately from registration. Attendance does not establish course completion or issue a certificate. <Link to="/admin/dcs-registry">Manage DCS completion &amp; certificates in the registry</Link></p><p>Free registrations appear automatically. Paid registrations appear after payment verification and confirmation. All submissions are available under Registration review.</p><div className="pm-toolbar"><label>Search participants<input placeholder="Search by name, email or phone" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}}/></label><button className="tp-btn" onClick={()=>setView('import')}>＋ Import participants</button></div><div className="pm-selection"><span role="status">{selected.length} selected · Maximum 25 per send</span><div><button className="tp-btn tp-btn-ghost" disabled={!visible.some(p=>p.status==='registered')} onClick={()=>{setSelected(visible.filter(p=>p.status==='registered').slice(0,25).map(p=>p.id));setConfirm(false);}}>Select first {Math.min(25,visible.filter(p=>p.status==='registered').length)} registered</button><button className="tp-btn tp-btn-ghost" disabled={!selected.length} onClick={()=>{setSelected([]);setConfirm(false);}}>Clear</button><button className="tp-btn" disabled={!selected.length} onClick={()=>setView('reminders')}>Write reminder →</button></div></div>
        <div style={{overflowX:'auto'}}><table className="tp-table"><thead><tr><th>Select</th><th>Name</th><th>Email</th><th>Phone</th><th>Actual attendance</th><th>Action</th></tr></thead><tbody>{visible.map(p=><tr key={p.id}><td><input type="checkbox" aria-label={'Select '+p.name} checked={selected.includes(p.id)} disabled={p.status!=='registered' || (!selected.includes(p.id)&&selected.length>=25)} onChange={e=>{setConfirm(false);setSelected(e.target.checked?[...selected,p.id]:selected.filter(id=>id!==p.id));}}/></td><td>{p.name}{p.notes&&<details className="pm-question"><summary><span className="pm-question-dot" aria-hidden="true"/>View question / note<span className="pm-sr-only"> from {p.name}</span></summary><p>{p.notes}</p></details>}</td><td>{p.email}</td><td>{p.phone}</td><td><label className="pm-sr-only" htmlFor={"attendance-"+p.id}>Actual attendance for {p.name}</label><select id={"attendance-"+p.id} value={p.attendance_status||"not-recorded"} onChange={e=>run(()=>api(endpoint,{action:"attendance",id:p.id,attendance:e.target.value}))}><option value="not-recorded">Not recorded</option><option value="attended">Attended</option><option value="absent">Absent</option></select>{p.attendance_recorded_at&&<small style={{display:"block"}}>Updated {eventDateTime(p.attendance_recorded_at)} / {p.attendance_recorded_by_name||"Admin"}</small>}</td><td><button className="tp-btn tp-btn-ghost" onClick={()=>removeParticipant(p)}>Remove</button></td></tr>)}</tbody></table></div>{!visible.length && <p>No matching participants.</p>}
      </fieldset>
      <div className="pm-pagination"><span>{filtered.length} matching participants · Page {currentPage} of {totalPages}</span><div><button className="tp-btn tp-btn-ghost" disabled={busy||currentPage===1} onClick={()=>setPage(currentPage-1)}>Previous</button><button className="tp-btn tp-btn-ghost" disabled={busy||currentPage===totalPages} onClick={()=>setPage(currentPage+1)}>Next</button></div></div>
      <section className="pm-history" aria-label="Removed participant history"><h2>History ({removed.length})</h2><p>Removed participants are kept here for recovery. Restoring does not send an email, change payment verification, or issue a refund.</p><a className="tp-btn tp-btn-ghost" href={'/api/admin/event-registration?activity='+activityId+'&export=csv&scope=history'}>Export History CSV</a>{removed.length?<div style={{overflowX:'auto'}}><table className="tp-table"><thead><tr><th>Name</th><th>Email</th><th>Removed on</th><th>Removed by</th><th>Action</th></tr></thead><tbody>{removed.map(p=><tr key={p.id}><td>{p.name}</td><td>{p.email}</td><td>{p.removed_at?new Date(p.removed_at).toLocaleString('en-MY'):'Not recorded (legacy record)'}</td><td>{p.removed_by_name||'Not recorded'}</td><td><button className="tp-btn tp-btn-ghost" disabled={busy} onClick={()=>restoreParticipant(p)}>Restore</button></td></tr>)}</tbody></table></div>:<p>No removed participants. Removing someone will place their record here.</p>}</section>
      </div><div hidden={view!=='reminders'}>
      <fieldset disabled={busy}><legend>Send an event reminder</legend><div className="pm-recipient-note"><strong>{selected.length} recipients selected</strong><p>Choose participants from the list, write your message, then review it before sending.</p><button className="tp-btn tp-btn-ghost" onClick={()=>setView('participants')}>Choose recipients</button></div><p>Reminders go individually to selected registered participants. Add the online joining link below if needed.</p>
        <label style={{display:'block'}}>Subject <input value={subject} maxLength={200} onChange={e=>{setSubject(e.target.value);setConfirm(false);}}/></label>
        <label style={{display:'block'}}>Message <textarea rows={9} style={{width:'100%'}} value={message} maxLength={5000} onChange={e=>{setMessage(e.target.value);setConfirm(false);}}/></label>
        <button className="tp-btn" disabled={!selected.length || !subject.trim() || !message.trim()} onClick={()=>setConfirm(true)}>Review reminder ({selected.length} recipients)</button>
        {confirm && <div className="tp-card"><h3>Confirm reminder</h3><p>To: {data.participants.filter(p=>selected.includes(p.id)).map(p=>p.email).join(', ')}</p><strong>{subject}</strong><p style={{whiteSpace:'pre-wrap'}}>{message}</p><p>Identical messages previously attempted for a recipient are skipped. “Sent” means accepted by the email provider; inbox delivery is not guaranteed.</p><button className="tp-btn" onClick={()=>run(async()=>{const result=await api(endpoint,{action:'remind',ids:selected,subject,message});setNotice(`${result.sent} sent; ${result.failed} failed; ${result.uncertain} uncertain; ${result.skipped} previously attempted messages skipped.`);setConfirm(false);setSelected([]);})}>Confirm and send</button><button className="tp-btn tp-btn-ghost" onClick={()=>setConfirm(false)}>Back to editing</button></div>}
      </fieldset>
      </div><section className="pm-history" hidden={view!=='history'}>
      <h2>Reminder history (latest 100)</h2>{!data.deliveries.length && <p className="pm-alert">No reminders sent yet. Your sending activity will appear here.</p>}<p>For failed, uncertain, or interrupted “sending” entries, check Brevo logs before sending again. Identical attempts are retained to prevent accidental duplicates.</p><div style={{overflowX:'auto'}}><table className="tp-table"><thead><tr><th>Recipient</th><th>Subject</th><th>Status</th><th>Attempted</th><th>Details</th></tr></thead><tbody>{data.deliveries.map(d=><tr key={d.id}><td>{d.email}</td><td>{d.subject}</td><td>{d.status}</td><td>{new Date(d.created_at).toLocaleString()}</td><td>{d.error || d.provider_id || '—'}</td></tr>)}</tbody></table></div>
      <h2>Import history (latest 20)</h2>{data.imports.map(i=><p key={i.id}>{new Date(i.imported_at).toLocaleString()} · {i.filename} · {i.added} added, {i.skipped} existing skipped</p>)}
      {!data.imports.length && <p>No imports yet. Start by uploading your Google Form responses.</p>}</section>
    </>}
  </section>;
}
