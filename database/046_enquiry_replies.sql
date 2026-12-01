-- Email replies sent to website visitors from Admin -> Enquiries & Subscribers.
-- Follow-up notes stay internal; only text typed in the reply box is emailed.
CREATE TABLE IF NOT EXISTS enquiry_replies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 enquiry_id uuid NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
 body text NOT NULL CHECK (length(btrim(body)) BETWEEN 1 AND 5000),
 sent_by uuid REFERENCES users(id) ON DELETE SET NULL,
 status text NOT NULL DEFAULT 'sending' CHECK (status IN ('sending','sent','failed','uncertain')),
 message_id text,
 error text,
 created_at timestamptz NOT NULL DEFAULT now(),
 sent_at timestamptz
);
CREATE INDEX IF NOT EXISTS enquiry_replies_enquiry_idx ON enquiry_replies(enquiry_id, created_at DESC);
