-- Keep the Brevo "Get Updated" contact list in step with website sign-ups.
-- Any sign-up, unsubscribe, resubscribe or detail change marks the subscriber
-- as pending; the API's background worker then adds or removes them in Brevo
-- and retries if Brevo is unavailable. State lives in a side table so syncing
-- does not add entries to the subscriber audit log.
CREATE TABLE IF NOT EXISTS subscriber_brevo_sync (
 subscriber_id uuid PRIMARY KEY,
 version integer NOT NULL DEFAULT 1,
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','synced','failed')),
 attempts integer NOT NULL DEFAULT 0,
 next_attempt_at timestamptz,
 synced_at timestamptz,
 error text,
 old_email text,
 deleted boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS subscriber_brevo_sync_pending_idx ON subscriber_brevo_sync(next_attempt_at) WHERE status = 'pending';

CREATE OR REPLACE FUNCTION mark_subscriber_brevo_pending() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE previous_email text;
BEGIN
 IF TG_OP = 'DELETE' THEN
  INSERT INTO subscriber_brevo_sync(subscriber_id, old_email, deleted) VALUES (OLD.id, OLD.email, true)
  ON CONFLICT (subscriber_id) DO UPDATE SET deleted = true, old_email = coalesce(subscriber_brevo_sync.old_email, EXCLUDED.old_email),
   status = 'pending', version = subscriber_brevo_sync.version + 1, attempts = 0, next_attempt_at = NULL, error = NULL, updated_at = now();
  RETURN NULL;
 END IF;
 IF TG_OP = 'UPDATE' THEN
  IF (NEW.name, lower(NEW.email), NEW.country, NEW.state, NEW.city, NEW.consent_at, NEW.unsubscribed_at)
     IS NOT DISTINCT FROM (OLD.name, lower(OLD.email), OLD.country, OLD.state, OLD.city, OLD.consent_at, OLD.unsubscribed_at) THEN
   RETURN NULL;
  END IF;
  IF lower(NEW.email) <> lower(OLD.email) THEN previous_email := OLD.email; END IF;
 END IF;
 INSERT INTO subscriber_brevo_sync(subscriber_id, old_email) VALUES (NEW.id, previous_email)
 ON CONFLICT (subscriber_id) DO UPDATE SET old_email = coalesce(subscriber_brevo_sync.old_email, EXCLUDED.old_email),
  status = 'pending', version = subscriber_brevo_sync.version + 1, attempts = 0, next_attempt_at = NULL, error = NULL, updated_at = now();
 RETURN NULL;
END $$;
DROP TRIGGER IF EXISTS subscriber_brevo_sync_mark ON subscribers;
CREATE TRIGGER subscriber_brevo_sync_mark AFTER INSERT OR UPDATE OR DELETE ON subscribers
 FOR EACH ROW EXECUTE FUNCTION mark_subscriber_brevo_pending();

-- Existing subscribers are queued once so Brevo catches up after deploy.
INSERT INTO subscriber_brevo_sync(subscriber_id) SELECT id FROM subscribers ON CONFLICT (subscriber_id) DO NOTHING;
