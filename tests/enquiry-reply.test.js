import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enquiryReplyMessage, sendEnquiryReply } from '../server/enquiry-reply.js';

const env = { BREVO_API_KEY: 'test', BREVO_SENDER_EMAIL: 'sender@example.org', BREVO_SENDER_NAME: 'RCBC Dementia Care', ENQUIRY_ADMIN_EMAIL: 'team@example.org' };
const enquiry = { id: '12345678-1234-1234-1234-123456789012', name: 'Visitor <b>', email: 'visitor@example.org', status: 'new', message: 'What is dementia?', admin_comment: 'Internal: ask Dr Ling', received_at: '2026-12-02T01:00:00Z' };
const admin = { id: 'admin-1', role: 'admin' };

function fakeRun() {
  const queries = [];
  const tx = { async query(sql, values) {
    queries.push([sql, values]);
    if (sql.startsWith('SELECT * FROM enquiries')) return { rows: values[0] === enquiry.id ? [enquiry] : [] };
    if (sql.startsWith('INSERT INTO enquiry_replies')) return { rows: [{ id: 'reply-1' }] };
    return { rows: [] };
  } };
  return { queries, run: async fn => fn(tx) };
}

test('reply goes to the visitor, team inbox receives answers, notes are never included', () => {
  const message = enquiryReplyMessage(enquiry, 'Dementia is an umbrella term.', env, 'reply-1');
  assert.deepEqual(message.to, [{ email: 'visitor@example.org', name: 'Visitor <b>' }]);
  assert.equal(message.replyTo.email, 'team@example.org');
  assert.equal(message.headers.idempotencyKey, 'reply-1');
  assert.ok(message.textContent.includes('Dementia is an umbrella term.'));
  assert.ok(message.textContent.includes('What is dementia?'));
  assert.ok(!message.textContent.includes('ask Dr Ling') && !message.htmlContent.includes('ask Dr Ling'));
  assert.ok(message.htmlContent.includes('Visitor &lt;b&gt;') && !message.htmlContent.includes('Visitor <b>'));
});

test('sent reply is recorded and the enquiry becomes Responded', async () => {
  const { queries, run } = fakeRun(); let sent;
  const request = async (path, { data }) => { sent = data; return { messageId: 'm-1' }; };
  const result = await sendEnquiryReply({ user: admin, id: enquiry.id, message: '  Thanks for asking.  ', env, request, run });
  assert.equal(result.sentTo, 'visitor@example.org');
  assert.ok(sent.textContent.includes('Thanks for asking.'));
  assert.ok(queries.some(([sql, v]) => sql.startsWith('UPDATE enquiry_replies') && v[1] === 'sent' && v[2] === 'm-1'));
  assert.ok(queries.some(([sql]) => sql.startsWith("UPDATE enquiries SET status='closed'")));
  assert.ok(queries.some(([sql, v]) => sql.includes('INSERT INTO audit_log') && v[3] === 'email reply sent'));
});

test('a rejected email is recorded as not sent and leaves the enquiry status alone', async () => {
  const { queries, run } = fakeRun();
  const request = async () => { throw Object.assign(new Error('Brevo rejected the request.'), { providerStatus: 400 }); };
  await assert.rejects(sendEnquiryReply({ user: admin, id: enquiry.id, message: 'Hello', env, request, run }), /not sent/);
  assert.ok(queries.some(([sql, v]) => sql.startsWith('UPDATE enquiry_replies') && v[1] === 'failed'));
  assert.ok(!queries.some(([sql]) => sql.startsWith('UPDATE enquiries')));
});

test('empty, too long, unknown or unconfigured replies are refused before emailing', async () => {
  const request = async () => assert.fail('must not send');
  const { run } = fakeRun();
  await assert.rejects(sendEnquiryReply({ user: admin, id: enquiry.id, message: '   ', env, request, run }), /Write a reply/);
  await assert.rejects(sendEnquiryReply({ user: admin, id: enquiry.id, message: 'x'.repeat(5001), env, request, run }), /under 5000/);
  await assert.rejects(sendEnquiryReply({ user: admin, id: enquiry.id, message: 'Hi', env: {}, request, run }), e => e.status === 503);
  await assert.rejects(sendEnquiryReply({ user: admin, id: '00000000-0000-0000-0000-000000000000', message: 'Hi', env, request, run }), e => e.status === 404);
});

test('closing without reply marks Responded, logs the reason and sends nothing', async () => {
  const { closeEnquiryWithoutReply } = await import('../server/enquiry-reply.js');
  const queries = [];
  const run = async fn => fn({ async query(sql, values) { queries.push([sql, values]); return { rows: sql.startsWith('SELECT') ? [{ id: enquiry.id, status: 'new' }] : [] }; } });
  await closeEnquiryWithoutReply({ user: admin, id: enquiry.id, reason: '  Spam  ', run });
  assert.ok(queries.some(([sql, v]) => sql.startsWith("UPDATE enquiries SET status='closed'") && v[1] === 'Spam'));
  assert.ok(queries.some(([sql, v]) => sql.includes('INSERT INTO audit_log') && v[3] === 'closed without reply'));
  queries.length = 0;
  await closeEnquiryWithoutReply({ user: admin, id: enquiry.id, reason: '', run });
  assert.ok(queries.some(([, v]) => v?.[1] === 'Closed without reply.'));
  const closed = async fn => fn({ async query() { return { rows: [{ id: enquiry.id, status: 'closed' }] }; } });
  await assert.rejects(closeEnquiryWithoutReply({ user: admin, id: enquiry.id, run: closed }), e => e.status === 409);
});
