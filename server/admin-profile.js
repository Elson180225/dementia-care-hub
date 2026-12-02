import { pool, transaction } from './db.js';
import { checkPassword, fail } from './auth.js';
import { decision } from './decisions.js';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const photoPattern = /^\/api\/files\/[a-f0-9-]{36}$/i;

/** Saves the signed-in admin's own name, email and profile photo. Changing the email needs the current password. */
export async function saveAdminProfile({ user, data, run = transaction }) {
 if (user?.role !== 'admin') fail('Admin access required', 403);
 const name = typeof data?.name === 'string' ? data.name.trim() : '';
 const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';
 const avatarUrl = typeof data?.avatarUrl === 'string' ? data.avatarUrl.trim() : '';
 if (!name || name.length > 100) fail('Enter your name (up to 100 characters).');
 if (!emailPattern.test(email) || email.length > 254) fail('Enter a valid email address.');
 if (avatarUrl && !photoPattern.test(avatarUrl)) fail('Choose a photo uploaded from this page.');
 return run(async db => {
  const current = (await db.query('SELECT id,name,email,password_hash,avatar_url FROM users WHERE id=$1 FOR UPDATE', [user.id])).rows[0];
  if (!current) fail('Account not found', 404);
  const emailChanged = email !== String(current.email).toLowerCase();
  if (emailChanged) {
   if (typeof data.currentPassword !== 'string' || !data.currentPassword || !checkPassword(data.currentPassword, current.password_hash)) {
    fail('Enter your current password to change your email address.', 403);
   }
   if ((await db.query('SELECT 1 FROM users WHERE lower(email)=$1 AND id<>$2', [email, user.id])).rowCount) fail('Another account already uses this email address.', 409);
  }
  if (avatarUrl && avatarUrl !== current.avatar_url) {
   const fileId = avatarUrl.split('/').at(-1);
   if (!(await db.query("SELECT 1 FROM files WHERE id=$1 AND owner_id=$2 AND kind='photo'", [fileId, user.id])).rowCount) fail('Choose a photo uploaded from this page.');
  }
  const saved = (await db.query('UPDATE users SET name=$2,email=$3,avatar_url=$4 WHERE id=$1 RETURNING id,name,email,role,avatar_url',
   [user.id, name, email, avatarUrl || null])).rows[0];
  const changes = [name !== current.name && 'name', emailChanged && 'email', (avatarUrl || null) !== current.avatar_url && 'photo'].filter(Boolean);
  if (changes.length) await decision(db, user, 'users', user.id, 'profile updated', `Changed ${changes.join(', ')}`);
  return saved;
 }, user.id);
}

export async function adminProfile(user, db = pool) {
 return (await db.query('SELECT id,name,email,role,avatar_url FROM users WHERE id=$1', [user.id])).rows[0];
}
