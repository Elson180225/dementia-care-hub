-- Remove the placeholder trainer accounts that migration 023 created from the
-- poster facilitator list (emails ending @unclaimed.invalid, sign-in off).
-- RCBC will add trainers with real account details through the Admin Portal.
--
-- Safety rules:
--  * Only users with role 'trainer' AND a placeholder @unclaimed.invalid email
--    are considered. Admin accounts and trainers with a real email are never
--    touched.
--  * A placeholder trainer that any other record still points to (an activity,
--    training record, uploaded file, review, etc.) is kept, so no history is
--    broken. Sessions and password-reset tokens are removed automatically.
--  * Audit log entries are kept.
DO $$
DECLARE
  candidate uuid;
  fk record;
  linked boolean;
  hits integer;
BEGIN
  FOR candidate IN
    SELECT u.id FROM users u
    WHERE u.role = 'trainer' AND u.email LIKE '%@unclaimed.invalid'
  LOOP
    linked := false;
    FOR fk IN
      SELECT c.conrelid::regclass AS tbl, a.attname AS col
      FROM pg_constraint c
      JOIN pg_attribute a ON a.attrelid = c.conrelid AND a.attnum = ANY (c.conkey)
      WHERE c.contype = 'f'
        AND c.confrelid IN ('users'::regclass, 'trainer_profiles'::regclass)
        AND c.confdeltype <> 'c'
        AND NOT (c.conrelid = 'trainer_profiles'::regclass AND a.attname = 'id')
    LOOP
      EXECUTE format('SELECT count(*) FROM %s WHERE %I = $1', fk.tbl, fk.col)
        INTO hits USING candidate;
      IF hits > 0 THEN
        linked := true;
        EXIT;
      END IF;
    END LOOP;

    IF NOT linked THEN
      DELETE FROM trainer_profiles WHERE id = candidate;
      DELETE FROM users WHERE id = candidate;
    END IF;
  END LOOP;
END $$;
