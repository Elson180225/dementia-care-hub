-- Sample trainer hours for the demo (Admin -> Trainer Hours & Reports).
-- Two clearly marked, private activities led by the trainer account
-- "Kopielson". They are never shown on the public website (no publication
-- date). One has verified hours (counted in totals and the annual Excel
-- report); the other is confirmed by the trainer and waits for admin review.
-- Skipped if the Kopielson trainer account or an admin does not exist.
DO $$
DECLARE
  trainer uuid := (SELECT id FROM users WHERE role = 'trainer' AND lower(trim(name)) = 'kopielson' ORDER BY id LIMIT 1);
  admin uuid := (SELECT id FROM users WHERE role = 'admin' AND enabled ORDER BY id LIMIT 1);
  first_id uuid; second_id uuid;
BEGIN
  IF trainer IS NULL OR admin IS NULL THEN RETURN; END IF;
  IF EXISTS (SELECT 1 FROM activities WHERE title LIKE 'SAMPLE – % (demo)') THEN RETURN; END IF;

  INSERT INTO activities (created_by, title, starts_at, ends_at, type, mode, city, venue, language, audience, description,
                          planned_hours, status, content_approval_status, organiser_kind, organiser_name)
  VALUES (trainer, 'SAMPLE – Dementia Awareness Talk (demo)', '2026-10-18 09:00+08', '2026-10-18 12:00+08', 'Public Talk', 'Physical',
          'Kuching', 'Sample Community Hall', 'English', 'General public',
          'Sample activity for the demo. Not a real event and never shown on the website.', 3, 'completed', 'approved', 'rcbc', 'RCBC')
  RETURNING id INTO first_id;
  INSERT INTO completions (activity_id, actual_venue, participants, actual_hours, status, verified_by, verified_at, actual_starts_at, actual_ends_at)
  VALUES (first_id, 'Sample Community Hall', 25, 3, 'verified', admin, now(), '2026-10-18 09:00+08', '2026-10-18 12:00+08');
  INSERT INTO activity_trainers (activity_id, trainer_id, role, actual_hours, topic, contribution_status, confirmed_at, reviewed_by, reviewed_at)
  VALUES (first_id, trainer, 'Trainer', 3, 'Early signs of dementia', 'verified', now(), admin, now());

  INSERT INTO activities (created_by, title, starts_at, ends_at, type, mode, city, venue, language, audience, description,
                          planned_hours, status, content_approval_status, organiser_kind, organiser_name)
  VALUES (trainer, 'SAMPLE – Family Caregiver Workshop (demo)', '2026-11-08 14:00+08', '2026-11-08 16:30+08', 'Workshop', 'Physical',
          'Sibu', 'Sample Training Room', 'Malay', 'Family caregivers',
          'Sample activity for the demo. Not a real event and never shown on the website.', 2.5, 'completed', 'approved', 'rcbc', 'RCBC')
  RETURNING id INTO second_id;
  INSERT INTO completions (activity_id, actual_venue, participants, actual_hours, status, verified_by, verified_at, actual_starts_at, actual_ends_at)
  VALUES (second_id, 'Sample Training Room', 12, 2.5, 'verified', admin, now(), '2026-11-08 14:00+08', '2026-11-08 16:30+08');
  INSERT INTO activity_trainers (activity_id, trainer_id, role, actual_hours, topic, contribution_status, confirmed_at)
  VALUES (second_id, trainer, 'Trainer', 2.5, 'Communicating with a person living with dementia', 'confirmed', now());
END $$;
