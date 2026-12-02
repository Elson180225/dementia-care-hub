import { Field } from '../../trainer-portal/ui';
import { useState } from 'react';
import './Users.css';
import { api, useTrainer } from '../../trainer-portal/TrainerContext';


export default function Users() {
  const { state } = useTrainer();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');

  const admins = state.users.filter((u) => u.role === 'admin');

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
        <p className="tp-dev">Admin accounts can't be changed from this page. Trainers are managed in Trainer Management.</p>
      </section>

    </>
  );
}
