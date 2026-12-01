import { useEffect, useState } from 'react';
import { api } from '../trainer-portal/TrainerContext';

const MAX = 5000;
const when = d => new Date(d).toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur', dateStyle: 'medium', timeStyle: 'short' });
const STATUS = { sent: 'Sent', failed: 'Not sent', uncertain: 'Delivery unknown – check Brevo', sending: 'Sending' };

/** Reply box on an enquiry card: emails the typed reply to the visitor. Follow-up notes stay internal. */
export default function EnquiryReply({ enquiry, onClose, onSent }) {
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [past, setPast] = useState([]);
  const id = 'reply-' + enquiry.id;

  useEffect(() => {
    let live = true;
    api('/api/admin/enquiry-replies?id=' + encodeURIComponent(enquiry.id)).then(rows => { if (live) setPast(rows); }).catch(() => {});
    return () => { live = false; };
  }, [enquiry.id]);

  async function send(e) {
    e.preventDefault();
    if (!text.trim()) { setError('Write a reply before sending.'); return; }
    if (!window.confirm(`Send this reply to ${enquiry.email}? Emails can't be unsent.`)) return;
    setBusy(true); setError('');
    try {
      const result = await api('/api/admin/enquiry-reply', { id: enquiry.id, message: text });
      onSent(`Reply emailed to ${result.sentTo}. The enquiry is now marked Responded.`);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <form className="enquiry-reply" onSubmit={send}>
      <label htmlFor={id}><strong>Reply to {enquiry.name || 'the visitor'} by email</strong></label>
      <p className="enquiry-reply-hint">Goes to {enquiry.email} from RCBC's email address, with their original message underneath. If they reply, it goes to the RCBC team inbox. Follow-up notes are not included.</p>
      <textarea id={id} rows={6} maxLength={MAX} value={text} disabled={busy} onChange={e => setText(e.target.value)}
        placeholder={`Thank you for contacting us. …`} />
      <p className="enquiry-reply-count">{text.length} / {MAX}</p>
      {error && <p role="alert" className="enquiry-reply-error">{error}</p>}
      <div className="tp-actions">
        <button className="tp-btn" disabled={busy || !text.trim()}>{busy ? 'Sending…' : 'Send reply'}</button>
        <button type="button" className="tp-btn tp-btn-ghost" disabled={busy} onClick={onClose}>Cancel</button>
      </div>
      {past.length > 0 && <details className="enquiry-reply-past"><summary>Earlier replies ({past.length})</summary>
        {past.map(r => <article key={r.id}><p><strong>{STATUS[r.status] || r.status}</strong> · {when(r.sent_at || r.created_at)}{r.sent_by_name ? ` · ${r.sent_by_name}` : ''}</p><p style={{ whiteSpace: 'pre-wrap' }}>{r.body}</p>{r.error && <p>{r.error}</p>}</article>)}
      </details>}
    </form>
  );
}
