import { createBrevo } from './brevo.js';
import { pool, transaction } from './db.js';
import { decision } from './decisions.js';
import { fail } from './auth.js';

export const MAX_REPLY_LENGTH = 5000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const idPattern = /^[a-f0-9-]{36}$/i;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const paragraphs = text => escapeHtml(text).split(/\n{2,}/).map(part => `<p style="margin:0 0 14px;line-height:1.6;">${part.replace(/\n/g, '<br>')}</p>`).join('');

export function replyConfigured(env = process.env) {
 return Boolean(env.BREVO_API_KEY && emailPattern.test(env.BREVO_SENDER_EMAIL || ''));
}

/** Email that carries an admin's reply to the visitor who sent the enquiry. */
export function enquiryReplyMessage(enquiry, text, env = process.env, replyId = enquiry.id) {
 if (!emailPattern.test(env.BREVO_SENDER_EMAIL || '')) throw new Error('Configure BREVO_SENDER_EMAIL');
 if (!emailPattern.test(enquiry.email || '')) throw new Error('The visitor email address is not valid');
 const team = env.BREVO_SENDER_NAME || 'RCBC Dementia Care';
 const replyTo = emailPattern.test(env.ENQUIRY_ADMIN_EMAIL || '') ? env.ENQUIRY_ADMIN_EMAIL : env.BREVO_SENDER_EMAIL;
 const name = String(enquiry.name || '').replace(/[\r\n]+/g, ' ').trim();
 const received = enquiry.received_at && !Number.isNaN(new Date(enquiry.received_at).getTime())
  ? new Date(enquiry.received_at).toLocaleDateString('en-MY', { timeZone: 'Asia/Kuala_Lumpur', dateStyle: 'long' }) : '';
 const original = String(enquiry.message || '');
 const textContent = [
  `Dear ${name || 'visitor'},`,
  text,
  `Kind regards,\n${team}\nDementia Care Connect | Rotary Club of Bintulu Central`,
  `---\nYour enquiry${received ? ` (${received})` : ''}:\n${original}`,
  'You can reply to this email if you have more questions.'
 ].join('\n\n');
 const htmlContent = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Reply to your enquiry</title></head>
<body style="margin:0;padding:0;background:#f4f1f7;font-family:Arial,Helvetica,sans-serif;color:#2c2038;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1f7;padding:24px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;padding:28px;">
<tr><td style="font-size:13px;font-weight:bold;color:#5d2f91;letter-spacing:.04em;padding-bottom:18px;">Dementia Care Connect | Rotary Club of Bintulu Central</td></tr>
<tr><td style="font-size:15px;">
<p style="margin:0 0 14px;">Dear ${escapeHtml(name || 'visitor')},</p>
${paragraphs(text)}
<p style="margin:18px 0 0;line-height:1.6;">Kind regards,<br>${escapeHtml(team)}</p>
</td></tr>
<tr><td style="padding-top:22px;border-top:1px solid #e8e2ee;margin-top:22px;font-size:13px;color:#665a72;">
<p style="margin:16px 0 6px;font-weight:bold;">Your enquiry${received ? ` (${escapeHtml(received)})` : ''}:</p>
<p style="margin:0;white-space:pre-wrap;line-height:1.5;">${escapeHtml(original)}</p>
<p style="margin:16px 0 0;">You can reply to this email if you have more questions.</p>
</td></tr></table></td></tr></table></body></html>`;
 return {
  sender: { name: team, email: env.BREVO_SENDER_EMAIL },
  to: [{ email: enquiry.email, ...(name ? { name } : {}) }],
  replyTo: { email: replyTo, name: team },
  subject: 'Reply to your enquiry – Dementia Care Connect',
  textContent, htmlContent,
  tags: ['enquiry-reply'], headers: { idempotencyKey: replyId }
 };
}

export async function listEnquiryReplies(id, db = pool) {
 if (!idPattern.test(id || '')) fail('Invalid enquiry reference');
 return (await db.query(`SELECT r.id,r.body,r.status,r.error,r.created_at,r.sent_at,u.name AS sent_by_name
  FROM enquiry_replies r LEFT JOIN users u ON u.id=r.sent_by WHERE r.enquiry_id=$1 ORDER BY r.created_at DESC`, [id])).rows;
}

/** Records the reply, emails it through Brevo, then marks the enquiry Responded. */
export async function sendEnquiryReply({ user, id, message, env = process.env, request = createBrevo({ env }), run = transaction }) {
 if (!idPattern.test(id || '')) fail('Invalid enquiry reference');
 const text = typeof message === 'string' ? message.trim() : '';
 if (!text) fail('Write a reply before sending');
 if (text.length > MAX_REPLY_LENGTH) fail(`Keep the reply under ${MAX_REPLY_LENGTH} characters`);
 if (!replyConfigured(env)) fail('Email sending is not set up on this server (BREVO_API_KEY and BREVO_SENDER_EMAIL). Reply from your own email instead.', 503);
 const { enquiry, replyId } = await run(async tx => {
  const enquiry = (await tx.query('SELECT * FROM enquiries WHERE id=$1 FOR UPDATE', [id])).rows[0];
  if (!enquiry) fail('Enquiry not found', 404);
  const replyId = (await tx.query('INSERT INTO enquiry_replies(enquiry_id,body,sent_by) VALUES($1,$2,$3) RETURNING id', [id, text, user.id])).rows[0].id;
  return { enquiry, replyId };
 }, user.id);
 let status = 'sent', receipt, error = null;
 try {
  receipt = await request('/smtp/email', { method: 'POST', data: enquiryReplyMessage(enquiry, text, env, replyId) });
  if (!receipt?.messageId) { status = 'uncertain'; error = 'Brevo did not return a receipt. Check Brevo logs before sending again.'; }
 } catch (failure) {
  status = failure.uncertain || !failure.providerStatus ? 'uncertain' : 'failed';
  error = status === 'uncertain' ? 'Delivery outcome unknown. Check Brevo logs before sending again.' : (failure.message || 'Email provider rejected the reply.');
 }
 await run(async tx => {
  await tx.query("UPDATE enquiry_replies SET status=$2,message_id=$3,error=$4,sent_at=CASE WHEN $2='sent' THEN now() ELSE NULL END WHERE id=$1", [replyId, status, receipt?.messageId || null, error]);
  if (status !== 'sent') return;
  await tx.query(`UPDATE enquiries SET status='closed',closed_at=coalesce(closed_at,now()),
   admin_comment=CASE WHEN btrim(coalesce(admin_comment,''))='' THEN 'Replied to the visitor by email.' ELSE admin_comment END WHERE id=$1`, [id]);
  await decision(tx, user, 'enquiries', id, 'email reply sent', text, enquiry.status, 'closed');
 }, user.id);
 if (status !== 'sent') fail(status === 'failed' ? `The reply was not sent: ${error}` : error, 502);
 return { ok: true, sentTo: enquiry.email };
}

export const MAX_CLOSE_REASON = 500;

/** Marks an enquiry Responded without emailing anyone (spam, duplicates, answered by phone). */
export async function closeEnquiryWithoutReply({ user, id, reason, run = transaction }) {
 if (!idPattern.test(id || '')) fail('Invalid enquiry reference');
 const note = (typeof reason === 'string' ? reason.trim() : '').slice(0, MAX_CLOSE_REASON) || 'Closed without reply.';
 await run(async tx => {
  const enquiry = (await tx.query('SELECT id,status FROM enquiries WHERE id=$1 FOR UPDATE', [id])).rows[0];
  if (!enquiry) fail('Enquiry not found', 404);
  if (enquiry.status === 'closed') fail('This enquiry is already marked Responded', 409);
  await tx.query("UPDATE enquiries SET status='closed',closed_at=now(),admin_comment=$2 WHERE id=$1", [id, note]);
  await decision(tx, user, 'enquiries', id, 'closed without reply', note, enquiry.status, 'closed');
 }, user.id);
 return { ok: true };
}

/** Permanently deletes an enquiry that has been answered or closed (its replies go with it). The audit log keeps a record. */
export async function deleteEnquiry({ user, id, run = transaction }) {
 if (!idPattern.test(id || '')) fail('Invalid enquiry reference');
 await run(async tx => {
  const enquiry = (await tx.query('SELECT id,status FROM enquiries WHERE id=$1 FOR UPDATE', [id])).rows[0];
  if (!enquiry) fail('Enquiry not found', 404);
  if (enquiry.status !== 'closed') fail('Reply to or close this enquiry before deleting it.', 409);
  await decision(tx, user, 'enquiries', id, 'deleted', 'Enquiry deleted after it was answered', enquiry.status, null);
  await tx.query('DELETE FROM enquiries WHERE id=$1', [id]);
 }, user.id);
 return { ok: true };
}
