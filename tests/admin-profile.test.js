import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword } from '../server/auth.js';
import { saveAdminProfile } from '../server/admin-profile.js';

const admin = { id: 'a1', role: 'admin' };
const photo = '/api/files/11111111-1111-4111-8111-111111111111';
function fakeRun({ otherEmail = false, ownsFile = true } = {}) {
  const row = { id: 'a1', name: 'Old Name', email: 'old@example.org', password_hash: hashPassword('Correct-pass-1'), avatar_url: null };
  const queries = [];
  const db = { async query(sql, values) {
    queries.push([sql, values]);
    if (sql.startsWith('SELECT id,name,email,password_hash')) return { rows: [row] };
    if (sql.startsWith('SELECT 1 FROM users')) return { rowCount: otherEmail ? 1 : 0, rows: [] };
    if (sql.startsWith('SELECT 1 FROM files')) return { rowCount: ownsFile ? 1 : 0, rows: [] };
    if (sql.startsWith('UPDATE users')) return { rows: [{ id: values[0], name: values[1], email: values[2], role: 'admin', avatar_url: values[3] }] };
    return { rows: [], rowCount: 1 };
  } };
  return { queries, run: async fn => fn(db) };
}

test('name and photo change without a password and are logged', async () => {
  const { queries, run } = fakeRun();
  const saved = await saveAdminProfile({ user: admin, data: { name: '  Elson 05 ', email: 'OLD@example.org', avatarUrl: photo }, run });
  assert.equal(saved.name, 'Elson 05');
  assert.equal(saved.email, 'old@example.org');
  assert.equal(saved.avatar_url, photo);
  assert.ok(queries.some(([sql, v]) => sql.includes('audit_log') && v[4] === 'Changed name, photo'));
});

test('changing the email needs the right current password and a free address', async () => {
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'new@example.org' }, run: fakeRun().run }), e => e.status === 403);
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'new@example.org', currentPassword: 'wrong' }, run: fakeRun().run }), e => e.status === 403);
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'new@example.org', currentPassword: 'Correct-pass-1' }, run: fakeRun({ otherEmail: true }).run }), e => e.status === 409);
  const saved = await saveAdminProfile({ user: admin, data: { name: 'A', email: 'New@Example.org', currentPassword: 'Correct-pass-1' }, run: fakeRun().run });
  assert.equal(saved.email, 'new@example.org');
});

test('only your own uploaded photo, a valid name and email, and admins are accepted', async () => {
  const { run } = fakeRun({ ownsFile: false });
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'old@example.org', avatarUrl: photo }, run }), /photo uploaded from this page/);
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'old@example.org', avatarUrl: 'https://evil.example/x.png' }, run }), /photo uploaded/);
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: ' ', email: 'old@example.org' }, run }), /Enter your name/);
  await assert.rejects(saveAdminProfile({ user: admin, data: { name: 'A', email: 'nope' }, run }), /valid email/);
  await assert.rejects(saveAdminProfile({ user: { id: 't', role: 'trainer' }, data: { name: 'A', email: 'a@b.co' }, run }), e => e.status === 403);
});
