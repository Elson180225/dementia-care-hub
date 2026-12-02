-- Published sample for Content & Resources -> Website content, slug
-- caregiver-guidance-home-safety. It appears on Caregiver Support -> Care guide
-- -> Home Safety, below the built-in tips. Skipped if that slug already exists.
INSERT INTO content_pages (slug, language, title, body, source, reviewer, last_reviewed_at, next_review_at, status, review_status, publication_status)
VALUES ('caregiver-guidance-home-safety', 'English', 'Home safety checklist (sample)',
 jsonb_build_object('text',
  'Sample content. A quick home safety check you can do this week:' || E'\n\n' ||
  '• Clear walkways: remove loose rugs, cables and clutter from the paths your family member uses most.' || E'\n' ||
  '• Light the way: add night lights between the bedroom and the toilet.' || E'\n' ||
  '• Bathroom: fit grab bars, use a non-slip mat and set the water heater to a safe temperature.' || E'\n' ||
  '• Kitchen: switch off the gas at the main valve when not cooking and keep sharp items stored away.' || E'\n' ||
  '• Medicines and chemicals: keep them locked and out of sight.' || E'\n' ||
  '• Doors: consider a simple door chime so you know when someone goes outside.' || E'\n\n' ||
  'Change one thing at a time so the home still feels familiar. For a personalised home assessment, ask an occupational therapist at your nearest hospital or clinic.'),
 'RCBC (sample for demo)', 'RCBC admin', now(), now() + interval '1 year', 'published', 'current', 'published')
ON CONFLICT (slug, language) DO NOTHING;
