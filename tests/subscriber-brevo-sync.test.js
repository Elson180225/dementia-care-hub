import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retryDelayMinutes, runSubscriberBrevoSync, MAX_ATTEMPTS } from '../server/subscriber-brevo-sync.js';

const env = { BREVO_API_KEY: 'key', BREVO_LIST_ID: '7' };
const base = { version: 3, attempts: 0, old_email: null, deleted: false, present: 'id', name: 'Ann', email: 'ann@example.org', country: 'Malaysia', state: 'Sarawak', city: 'Kuching', consent_at: new Date(), unsubscribed_at: null };
function fakeDb(rows) {
  const writes = [];
  return { writes, async query(sql, values) { if (sql.trim().startsWith('SELECT')) return { rows }; writes.push([sql.trim(), values]); return { rows: [] }; } };
}
function recorder(fail) { const calls = []; return { calls, request: async (path, opts) => { calls.push([path, opts]); if (fail) throw fail; return {}; } }; }

test('does nothing until Brevo and the list are configured', async () => {
  const db = { query() { assert.fail('must not read'); } };
  assert.equal((await runSubscriberBrevoSync({ db, env: {}, request: async () => assert.fail() })).configured, false);
  assert.equal((await runSubscriberBrevoSync({ db, env: { BREVO_API_KEY: 'k', BREVO_LIST_ID: 'abc' }, request: async () => assert.fail() })).configured, false);
});

test('a new subscriber is added to the list and marked synced for that version', async () => {
  const db = fakeDb([{ subscriber_id: 's1', ...base }]); const { calls, request } = recorder();
  const result = await runSubscriberBrevoSync({ db, env, request });
  assert.deepEqual(result, { configured: true, synced: 1, failed: 0 });
  assert.equal(calls[0][0], '/contacts');
  assert.deepEqual(calls[0][1].data.listIds, [7]);
  assert.equal(calls[0][1].data.attributes.CITY, 'Kuching');
  assert.match(db.writes[0][0], /status='synced'/);
  assert.deepEqual(db.writes[0][1], ['s1', 3]);
});

test('an unsubscribed person is removed from the list, not added', async () => {
  const db = fakeDb([{ subscriber_id: 's2', ...base, unsubscribed_at: new Date() }]); const { calls, request } = recorder();
  await runSubscriberBrevoSync({ db, env, request });
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], '/contacts/ann%40example.org');
  assert.deepEqual(calls[0][1].data, { unlinkListIds: [7] });
  assert.equal(calls[0][1].missing, true);
});

test('a changed email removes the old address and adds the new one; a deleted subscriber is removed', async () => {
  const db = fakeDb([{ subscriber_id: 's3', ...base, old_email: 'old@example.org' }, { subscriber_id: 's4', ...base, present: null, deleted: true, old_email: 'gone@example.org', email: null }]);
  const { calls, request } = recorder();
  await runSubscriberBrevoSync({ db, env, request });
  assert.deepEqual(calls.map(c => c[0]), ['/contacts/old%40example.org', '/contacts', '/contacts/gone%40example.org']);
  assert.match(db.writes[1][0], /^DELETE FROM subscriber_brevo_sync/);
});

test('a Brevo failure is kept for retry with back-off and gives up after the limit', async () => {
  const db = fakeDb([{ subscriber_id: 's5', ...base, attempts: 2 }]);
  const { request } = recorder(Object.assign(new Error('Brevo connection failed.'), { providerStatus: 0 }));
  const result = await runSubscriberBrevoSync({ db, env, request });
  assert.equal(result.failed, 1);
  const [sql, values] = db.writes[0];
  assert.match(sql, /CASE WHEN \$3 >= 10/);
  assert.deepEqual(values, ['s5', 3, 3, 'Brevo connection failed.', 4]);
  assert.equal(MAX_ATTEMPTS, 10);
  assert.equal(retryDelayMinutes(1), 1); assert.equal(retryDelayMinutes(20), 360);
});

test('a rate limit stops the batch so the rest wait for the next run', async () => {
  const db = fakeDb([{ subscriber_id: 'a', ...base }, { subscriber_id: 'b', ...base }]);
  const { calls, request } = recorder(Object.assign(new Error('Brevo rate limit reached.'), { providerStatus: 429 }));
  await runSubscriberBrevoSync({ db, env, request });
  assert.equal(calls.length, 1);
});
