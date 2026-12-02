import { Field } from '../../trainer-portal/ui';
import { useState } from 'react';
import './Users.css';
import { api, useTrainer } from '../../trainer-portal/TrainerContext';
import { ASSESSMENT_LABEL, teachingEligibility } from '../../../shared/teaching-eligibility';

const CERT_LABEL = { pending: 'Waiting for approval', certified: 'Certified', suspended: 'Suspended' };
const LISTING_LABEL = { none: 'Not listed', requested: 'Listing requested', approved: 'Publicly listed', returned: 'Listing returned', rejected: 'Listing not approved', suspended: 'Listing suspended' };

export default function Users() {
  const { state, refresh, dispatch } = useTrainer();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');

  const admins = state.users.filter((u) => u.role === 'admin');
  const trainers = state.users.filter((u) => u.role === 'trainer');

  async function invite(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    setBusy(true);
    try {
      const r = await api('/api/admin/invitations', { email });
      setLink(r.link);
      setMessage("Invitation link created. Send it to the new admin through RCBC's usual channel. It expires in 24 hours.");
    } catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  }

  async function setSignIn(u, enabled) {
    if (!enabled && !window.confirm(`Turn off sign-in for ${u.name}? They are signed out straight away.`)) return;
    setBusy(true);
    try { await api('/api/admin/users/sign-in', { id: u.id, enabled }); await refresh(); setMessage(enabled ? `${u.name} can sign in again.` : `${u.name} can no longer sign in.`); }
    catch (err) { setMessage(err.message); }
    finally { setBusy(false); }
  }

  async function withdraw(u) {
    const reason = window.prompt(`Withdraw ${u.name} as a trainer?\n\nThey can no longer sign in, teach or appear on the website. Their past activities and hours are kept.\n\nOptional reason:`, '');
    if (reason === null) return;
    setBusy(true);
    try {
      if (await dispatch({ type: 'ADMIN_TRAINER_ARCHIVE', id: u.id, revision: u.revision, reason })) setMessage(`${u.name} has been withdrawn. Restore them in Trainer Management if needed.`);
    } finally { setBusy(false); }
  }

  return (
    <>
      <h1>Users</h1>
      {message && <p className="tp-note" role="status">{message}</p>}

      <section className="tp-card">
        <h2>RCBC admins</h2>
        <form className="tp-toolbar" onSubmit={invite}>
          <Field id="invite-email" label="Invite a new admin by email"><input id="invite-email" name="email" type="email" required placeholder="name@example.com" /></Field>
          <button className="tp-btn" disabled={busy}>Create invitation link</button>
        </form>
        {link && <p>Invitation link: <a href={link}>{link}</a></p>}
        <div className="tp-table-wrap">
          <table className="tp-table">
            <thead><tr><th>Name</th><th>Email</th><th>Sign-in</th></tr></thead>
            <tbody>
              {admins.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong>
                    {u.id === state.adminSession?.id && <span className="tp-chip tp-chip-grey" style={{ marginLeft: 8 }}>You</span>}
                  </td>
                  <td>{u.email}</td>
                  <td>{u.enabled ? 'Can sign in' : 'Access turned off'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tp-dev">Admin accounts can't be changed from this page.</p>
      </section>

      <section className="tp-card">
        <h2 id="users-trainers-heading">Trainers</h2>
        <div className="tp-table-wrap users-trainers-wrap" role="region" aria-labelledby="users-trainers-heading" tabIndex={0}>
          <table className="tp-table users-trainers-table">
            <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Certification</th><th scope="col">Assessment</th><th scope="col">HCP</th><th scope="col">Teaching eligibility</th><th scope="col">Public listing</th><th scope="col">Sign-in</th><th scope="col">Actions</th></tr></thead>
            <tbody>
              {trainers.map((u) => (
                <tr key={u.id}>
                  <td data-label="Name"><strong>{u.name}</strong></td>
                  {/* Records without a sign-in account use a reserved placeholder address. */}
                  <td data-label="Email">{u.email?.endsWith('@unclaimed.invalid') ? <em>No account email yet</em> : u.email}</td>
                  <td data-label="Certification">{CERT_LABEL[u.certified_status] ?? 'Waiting for approval'}</td>
                  <td data-label="Assessment">{ASSESSMENT_LABEL[u.assessment_status] ?? 'Not assessed yet'}</td>
                  <td data-label="HCP">{u.healthcare_professional == null ? 'Not recorded' : u.healthcare_professional ? 'Yes' : 'No'}</td>
                  <td data-label="Teaching eligibility">{teachingEligibility(u.assessment_status, u.healthcare_professional, u.teaching_allowed)}</td>
                  <td data-label="Public listing">{LISTING_LABEL[u.listing_status] ?? 'Not listed'}</td>
                  <td data-label="Sign-in">{u.archived_at ? 'Withdrawn' : u.enabled ? 'Can sign in' : 'Cannot sign in'}</td>
                  <td data-label="Actions">
                    {u.archived_at ? <span className="tp-chip tp-chip-grey">Withdrawn</span> : <div className="users-actions">
                      <button type="button" className="tp-btn tp-btn-ghost" disabled={busy} onClick={() => setSignIn(u, !u.enabled)}>{u.enabled ? 'Turn off sign-in' : 'Allow sign-in'}</button>
                      <button type="button" className="tp-btn tp-btn-ghost" disabled={busy} onClick={() => withdraw(u)}>Withdraw trainer</button>
                    </div>}
                  </td>
                </tr>
              ))}
              {trainers.length === 0 && <tr><td colSpan="9">No trainer accounts yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
