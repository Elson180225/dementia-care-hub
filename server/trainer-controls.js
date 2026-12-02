import { transaction } from './db.js';
import { fail } from './auth.js';
import { decision } from './decisions.js';
import { profileSnapshot } from '../shared/trainer-governance.js';

/** Trainer Management switches: show on website, allow sign-in, can teach. */
export async function setTrainerControl({ user, id, control, value }) {
 if (!/^[a-f0-9-]{36}$/i.test(id || '')) fail('Invalid trainer reference');
 if (!['website', 'signin', 'teaching'].includes(control) || typeof value !== 'boolean') fail('Invalid change');
 return transaction(async db => {
  const p = (await db.query("SELECT p.*,u.name,u.enabled FROM trainer_profiles p JOIN users u ON u.id=p.id WHERE p.id=$1 AND u.role='trainer' FOR UPDATE OF p,u", [id])).rows[0];
  if (!p) fail('Trainer not found', 404);
  if (p.archived_at) fail('This trainer has been withdrawn. Restore them first.', 409);
  if (control === 'signin') {
   await db.query('UPDATE users SET enabled=$2 WHERE id=$1', [id, value]);
   await db.query('UPDATE trainer_profiles SET portal_access_enabled=$2,revision=revision+1,updated_at=now() WHERE id=$1', [id, value]);
   if (!value) await db.query('DELETE FROM sessions WHERE user_id=$1', [id]);
   await decision(db, user, 'trainer_profiles', id, value ? 'sign-in allowed' : 'sign-in turned off', '', String(p.enabled && p.portal_access_enabled), String(value));
  }
  if (control === 'teaching') {
   await db.query('UPDATE trainer_profiles SET teaching_allowed=$2,revision=revision+1,updated_at=now() WHERE id=$1', [id, value]);
   await decision(db, user, 'trainer_profiles', id, value ? 'can teach' : 'cannot teach', '', String(p.teaching_allowed), String(value));
  }
  if (control === 'website') {
   if (value) {
    if (p.certified_status !== 'certified') fail('Approve this trainer\'s access in Approvals before showing them on the website.', 409);
    if (!p.listing_consent_at) fail('This trainer has not agreed to be shown on the website yet. They give consent in their Trainer Portal profile.', 409);
    // Approving visibility publishes the trainer's current profile text.
    const snapshot = profileSnapshot({ ...p, contact_email: p.contact_email, contact_phone: p.contact_phone }, p.name);
    await db.query("UPDATE trainer_profiles SET listing_status='approved',approved_snapshot=$2::jsonb,status=CASE WHEN status='submitted' THEN 'approved' ELSE status END,listing_reviewed_by=$3,listing_reviewed_at=now(),revision=revision+1,updated_at=now() WHERE id=$1",
     [id, JSON.stringify(snapshot), user.id]);
   } else {
    await db.query("UPDATE trainer_profiles SET listing_status='suspended',listing_reviewed_by=$2,listing_reviewed_at=now(),revision=revision+1,updated_at=now() WHERE id=$1", [id, user.id]);
   }
   await decision(db, user, 'trainer_listing', id, value ? 'published' : 'unpublished', '', p.listing_status, value ? 'approved' : 'suspended');
  }
  return { ok: true };
 }, user.id);
}
