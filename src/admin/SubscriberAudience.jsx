import { useState } from 'react';
import { api } from '../trainer-portal/TrainerContext';

/** One button that copies all active Get Updated subscribers to Brevo, so RCBC can email them news and events. */
export default function SubscriberAudience() {
 const [busy, setBusy] = useState(false), [message, setMessage] = useState('');
 async function sync() {
  setBusy(true); setMessage('');
  try {
   const r = await api('/api/admin/subscribers/sync', {});
   setMessage(`${r.synced} ${r.synced === 1 ? 'subscriber' : 'subscribers'} sent to Brevo${r.suppressed ? `; ${r.suppressed} who unsubscribed ${r.suppressed === 1 ? 'was' : 'were'} removed` : ''}. You can now email them the latest news and events from Brevo.`);
  } catch (e) { setMessage(e.message); }
  finally { setBusy(false); }
 }
 return <section className="tp-card" aria-labelledby="subscriber-audience">
  <h2 id="subscriber-audience">Send news and events to subscribers</h2>
  <p>Copies everyone who signed up for Get Updated to Brevo, our email tool, and removes anyone who unsubscribed. Then write and send the newsletter in Brevo.</p>
  <div className="tp-actions"><button className="tp-btn" disabled={busy} onClick={sync}>{busy ? 'Sending…' : 'Send list to Brevo'}</button></div>
  {message && <p role="status">{message}</p>}
 </section>;
}
