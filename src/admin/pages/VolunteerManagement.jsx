import { Fragment, useEffect, useState } from 'react';

const VERIFY = { pending: 'Pending', verified: 'Verified', not_verified: 'Not verified' };
const RECORD = { active: 'Active', withdrawn: 'Withdrawn', archived: 'Archived' };
const TONE = { verified: 'green', pending: 'blue', not_verified: 'amber', active: 'green', withdrawn: 'grey', archived: 'grey' };
const when = d => (d ? new Date(d).toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur', dateStyle: 'medium', timeStyle: 'short' }) : '—');

/** Private list of people who offered to volunteer, with details opened one row at a time. */
export default function VolunteerManagement() {
  const [rows, setRows] = useState([]), [query, setQuery] = useState(''), [status, setStatus] = useState('active'), [verification, setVerification] = useState('');
  const [open, setOpen] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false), [loading, setLoading] = useState(true);
  async function refresh() { const r = await fetch('/api/admin/volunteers', { cache: 'no-store' }); if (!r.ok) throw Error('Could not load volunteer registrations.'); setRows(await r.json()); }
  useEffect(() => { refresh().catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  async function update(id, action) {
    setBusy(true); setError('');
    try {
      const r = await fetch('/api/admin/volunteers', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, action }) });
      const data = await r.json(); if (!r.ok) throw Error(data.error || 'Update failed'); await refresh();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  // One search box covers name, email, certificate, city, skills, languages and availability.
  const q = query.toLowerCase().trim();
  const filtered = rows.filter(r => (!q || [r.name, r.email, r.certificate, r.city, r.experience, r.languages, r.availability, r.interest].join(' ').toLowerCase().includes(q))
    && (!status || r.record_status === status) && (!verification || r.verification_status === verification));

  return <>
    <h1>Volunteer Resource Pool</h1>
    <p className="vol-intro">People who offered to volunteer through Caregiver Support → Volunteer. Private: never shown on the website. Verify a DCS–Family certificate before treating someone as verified.</p>
    {error && <p role="alert" className="vol-error">{error}</p>}
    <section className="tp-card vol-panel">
      <div className="vol-filters">
        <label className="vol-search">Search<input type="search" value={query} placeholder="Name, email, city, language, skills…" onChange={e => setQuery(e.target.value)} /></label>
        <label>Status<select value={status} onChange={e => setStatus(e.target.value)}><option value="">All</option>{Object.entries(RECORD).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
        <label>Certificate check<select value={verification} onChange={e => setVerification(e.target.value)}><option value="">All</option>{Object.entries(VERIFY).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      </div>
      <p className="vol-count" role="status">{loading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'volunteer' : 'volunteers'}`}</p>
      <div className="tp-table-wrap">
        <table className="tp-table vol-table">
          <thead><tr><th scope="col">Name</th><th scope="col">City</th><th scope="col">Languages</th><th scope="col">Availability</th><th scope="col">Certificate check</th><th scope="col">Status</th><th scope="col"><span className="tp-sr">Details</span></th></tr></thead>
          <tbody>
            {filtered.map(r => <Fragment key={r.id}>
              <tr className={open === r.id ? 'is-open' : undefined}>
                <td data-label="Name"><strong>{r.name}</strong><small>{r.email}</small></td>
                <td data-label="City">{r.city || '—'}</td>
                <td data-label="Languages">{r.languages || '—'}</td>
                <td data-label="Availability">{r.availability || '—'}</td>
                <td data-label="Certificate check"><span className={`tp-chip tp-chip-${TONE[r.verification_status] || 'grey'}`}>{VERIFY[r.verification_status] || r.verification_status}</span></td>
                <td data-label="Status"><span className={`tp-chip tp-chip-${TONE[r.record_status] || 'grey'}`}>{RECORD[r.record_status] || r.record_status}</span></td>
                <td><button type="button" className="tp-btn tp-btn-ghost vol-view" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}>{open === r.id ? 'Hide' : 'View'}</button></td>
              </tr>
              {open === r.id && <tr className="vol-details"><td colSpan={7}>
                <dl>{[['Email', r.email], ['Phone', r.phone], ['Certificate', r.certificate], ['Skills / experience', r.experience], ['Interest', r.interest], ['Consent', `${r.consent_version || '—'} · ${when(r.consent_at)}`], ['Withdrawn', r.withdrawn_at ? when(r.withdrawn_at) : '']].filter(([, v]) => v).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                <div className="tp-actions">
                  {r.record_status === 'active' && [['Verify certificate', 'verify'], ['Mark not verified', 'not_verified'], ['Return to pending', 'pending'], ['Withdraw consent', 'withdraw']].map(([label, action]) =>
                    <button key={action} type="button" className="tp-btn tp-btn-ghost" disabled={busy || r.verification_status === action || (action === 'verify' && r.verification_status === 'verified')} onClick={() => update(r.id, action)}>{label}</button>)}
                  {r.record_status !== 'archived' && <button type="button" className="tp-btn tp-btn-ghost" disabled={busy} onClick={() => update(r.id, 'archive')}>Archive</button>}
                </div>
              </td></tr>}
            </Fragment>)}
            {!loading && !filtered.length && <tr><td colSpan={7}>{rows.length ? 'No volunteers match these filters.' : 'No volunteer sign-ups yet. They appear here when people use Caregiver Support → Volunteer.'}</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  </>;
}
