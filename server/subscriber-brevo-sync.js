import { createBrevo } from './brevo.js';
import { subscriberPool } from './subscriber-db.js';

export const MAX_ATTEMPTS = 10;
const BATCH = 50;
// Wait 1, 2, 4 … minutes between retries, never more than 6 hours.
export const retryDelayMinutes = attempts => Math.min(2 ** Math.max(attempts - 1, 0), 360);

export function brevoListId(env = process.env) {
 const id = Number(env.BREVO_LIST_ID);
 return env.BREVO_API_KEY && Number.isSafeInteger(id) && id > 0 ? id : null;
}

const same = (a, b) => String(a || '').toLowerCase() === String(b || '').toLowerCase();

/** Brings Brevo's Get Updated list in line with the subscribers waiting in subscriber_brevo_sync. */
export async function runSubscriberBrevoSync({ db = subscriberPool, env = process.env, request = createBrevo({ env }), batch = BATCH } = {}) {
 const listId = brevoListId(env);
 if (!listId) return { configured: false, synced: 0, failed: 0 };
 const rows = (await db.query(`SELECT s.subscriber_id, s.version, s.attempts, s.old_email, s.deleted,
   u.id AS present, u.name, u.email, u.country, u.state, u.city, u.consent_at, u.unsubscribed_at
  FROM subscriber_brevo_sync s LEFT JOIN subscribers u ON u.id = s.subscriber_id
  WHERE s.status = 'pending' AND (s.next_attempt_at IS NULL OR s.next_attempt_at <= now())
  ORDER BY s.updated_at LIMIT $1`, [batch])).rows;
 let synced = 0, failed = 0;
 for (const row of rows) {
  try {
   const gone = row.deleted || !row.present;
   if (row.old_email && (gone || !same(row.old_email, row.email))) {
    await request('/contacts/' + encodeURIComponent(row.old_email), { method: 'PUT', data: { unlinkListIds: [listId] }, missing: true });
   }
   if (!gone) {
    if (row.consent_at && !row.unsubscribed_at) {
     await request('/contacts', { method: 'POST', data: { email: row.email, attributes: { NAME: row.name || '', COUNTRY: row.country || '', CITY: row.city || '', STATE: row.state || '' }, listIds: [listId], updateEnabled: true } });
    } else {
     await request('/contacts/' + encodeURIComponent(row.email), { method: 'PUT', data: { unlinkListIds: [listId] }, missing: true });
    }
   }
   if (gone) await db.query('DELETE FROM subscriber_brevo_sync WHERE subscriber_id=$1 AND version=$2', [row.subscriber_id, row.version]);
   else await db.query(`UPDATE subscriber_brevo_sync SET status='synced', synced_at=now(), attempts=0, next_attempt_at=NULL, error=NULL, old_email=NULL, updated_at=now()
    WHERE subscriber_id=$1 AND version=$2`, [row.subscriber_id, row.version]);
   synced++;
  } catch (error) {
   failed++;
   const attempts = row.attempts + 1;
   await db.query(`UPDATE subscriber_brevo_sync SET attempts=$3, error=$4, updated_at=now(),
    status=CASE WHEN $3 >= ${MAX_ATTEMPTS} THEN 'failed' ELSE 'pending' END,
    next_attempt_at=now() + make_interval(mins => $5::int)
    WHERE subscriber_id=$1 AND version=$2`, [row.subscriber_id, row.version, attempts, String(error.message || 'Brevo request failed').slice(0, 300), retryDelayMinutes(attempts)]);
   if (error.providerStatus === 429 || error.providerStatus === 401) break; // rate limited or bad key: wait for the next run
  }
 }
 return { configured: true, synced, failed };
}

let wake = null;
/** Asks the running worker to sync now (after a sign-up or unsubscribe) instead of waiting for the next minute. */
export function requestSubscriberBrevoSync() { wake?.(); }

export function startSubscriberBrevoWorker({ run = runSubscriberBrevoSync, logger = console, every = 60000 } = {}) {
 let running = false, again = false;
 const tick = async () => {
  if (running) { again = true; return; }
  running = true;
  try { do { again = false; await run(); } while (again); }
  catch { logger.error('Brevo subscriber sync failed. Check BREVO_API_KEY, BREVO_LIST_ID and the subscriber database migration.'); }
  finally { running = false; }
 };
 const timer = setInterval(tick, every); timer.unref?.(); void tick();
 wake = () => { void tick(); };
 return () => { clearInterval(timer); wake = null; };
}
