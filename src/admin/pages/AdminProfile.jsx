import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, useTrainer } from "../../trainer-portal/TrainerContext";
import PortalIcon from "../../trainer-portal/PortalIcon";
import PhotoCropper from "../PhotoCropper";

const initials = (name = "") => name.split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0]).join("").toUpperCase() || "?";

/** The signed-in admin's own profile: photo, name and email. */
export default function AdminProfile() {
  const { state, refresh } = useTrainer();
  const navigate = useNavigate();
  const me = state.adminSession;
  const [values, setValues] = useState({ name: me.name || "", email: me.email || "", avatarUrl: me.avatar_url || "", currentPassword: "" });
  const [busy, setBusy] = useState(false), [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(""), [error, setError] = useState("");
  const file = useRef(null);
  const [cropping, setCropping] = useState(null); // { src, temporary }
  const emailChanged = values.email.trim().toLowerCase() !== String(me.email || "").toLowerCase();
  const set = (key) => (e) => { setValues({ ...values, [key]: e.target.value }); setMessage(""); };

  // A new photo opens the adjust window first; the framed square is what gets uploaded.
  function choosePhoto(e) {
    const picked = e.target.files?.[0]; e.target.value = "";
    if (!picked) return;
    if (!/^image\/(png|jpeg|webp)$/.test(picked.type)) { setError("Choose a PNG, JPEG or WebP photo."); return; }
    if (picked.size > 8388608) { setError("Choose a photo of 8 MB or smaller."); return; }
    setError(""); setMessage("");
    setCropping({ src: URL.createObjectURL(picked), temporary: true });
  }
  function closeCropper() {
    if (cropping?.temporary) URL.revokeObjectURL(cropping.src);
    setCropping(null);
  }
  async function uploadCropped(blob) {
    closeCropper();
    setUploading(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/uploads?kind=photo", { method: "POST", headers: { "Content-Type": "image/jpeg", "X-File-Name": "profile-photo.jpg" }, body: blob });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The photo could not be uploaded.");
      setValues(v => ({ ...v, avatarUrl: result.url }));
      setMessage("Photo ready. Click Save to keep it.");
    } catch (err) { setError(err.message); }
    finally { setUploading(false); }
  }

  async function save(e) {
    e.preventDefault();
    if (!values.name.trim()) { setError("Enter your name."); return; }
    if (emailChanged && !values.currentPassword) { setError("Enter your current password to change your email address."); return; }
    setBusy(true); setError(""); setMessage("");
    try {
      await api("/api/admin/profile", { name: values.name, email: values.email, avatarUrl: values.avatarUrl, ...(emailChanged ? { currentPassword: values.currentPassword } : {}) });
      await refresh();
      setValues(v => ({ ...v, currentPassword: "" }));
      setMessage("Profile saved.");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="admin-profile">
      <button type="button" className="admin-profile-back" onClick={() => navigate(-1)}><span aria-hidden="true">←</span> Back</button>
      <h1>Your profile</h1>
      <div className="admin-profile-layout">
        <nav className="admin-profile-nav" aria-label="Profile sections">
          <span className="is-active" aria-current="page"><PortalIcon name="profile" /> Personal information</span>
        </nav>
        <form className="admin-profile-form" onSubmit={save} noValidate>
          <div className="admin-profile-photo">
            <span className="admin-profile-label">Profile photo</span>
            <button type="button" className="admin-profile-picture" onClick={() => file.current?.click()} disabled={uploading || busy} aria-label="Change profile photo">
              {values.avatarUrl ? <img src={values.avatarUrl} alt="Your profile photo" /> : <span aria-hidden="true">{initials(values.name)}</span>}
            </button>
            <input ref={file} type="file" accept=".png,.jpg,.jpeg,.webp" hidden onChange={choosePhoto} />
            {uploading ? <span role="status">Uploading…</span>
              : values.avatarUrl ? <span className="admin-profile-photo-links">
                  <button type="button" className="admin-profile-link" onClick={() => setCropping({ src: values.avatarUrl, temporary: false })}>Adjust photo</button>
                  <button type="button" className="admin-profile-link" onClick={() => file.current?.click()}>Change photo</button>
                  <button type="button" className="admin-profile-link" onClick={() => { setValues({ ...values, avatarUrl: "" }); setMessage(""); }}>Remove photo</button>
                </span>
              : <button type="button" className="admin-profile-link" onClick={() => file.current?.click()}>Add photo</button>}
          </div>
          <label className="admin-profile-field"><span>Name <span className="admin-profile-required" aria-hidden="true">*</span></span>
            <input value={values.name} maxLength={100} required onChange={set("name")} autoComplete="name" />
          </label>
          <label className="admin-profile-field"><span>Email <span className="admin-profile-required" aria-hidden="true">*</span></span>
            <input type="email" value={values.email} maxLength={254} required onChange={set("email")} autoComplete="email" />
          </label>
          {emailChanged && <label className="admin-profile-field"><span>Current password (needed to change your email)</span>
            <input type="password" value={values.currentPassword} onChange={set("currentPassword")} autoComplete="current-password" />
          </label>}
          {error && <p role="alert" className="admin-profile-error">{error}</p>}
          {message && <p role="status" className="admin-profile-ok">{message}</p>}
          <div className="admin-profile-actions"><button className="tp-btn" disabled={busy || uploading}>{busy ? "Saving…" : "Save"}</button></div>
        </form>
      </div>
      {cropping && <PhotoCropper src={cropping.src} onCancel={closeCropper} onDone={uploadCropped} />}
    </div>
  );
}
