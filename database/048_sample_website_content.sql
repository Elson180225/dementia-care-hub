-- One clearly marked sample in Admin -> Content & Resources -> Website content.
-- Slug "home" appears as "Project updates" on the Home page, so the demo can
-- show an item going from admin to the website. Edit or unpublish it once RCBC
-- supplies a real update. Skipped if a Home update already exists.
INSERT INTO content_pages (slug, language, title, body, source, reviewer, last_reviewed_at, next_review_at, status, review_status, publication_status)
VALUES ('home', 'English', 'SAMPLE – Project update (demonstration only)',
 jsonb_build_object('text', 'This is a sample project update shown for demonstration.' || E'\n\n' ||
  'RCBC can use this space on the Home page to share news, for example an upcoming dementia awareness talk, a new caregiver support group or a training intake.' || E'\n\n' ||
  'Admins edit it in Content & Resources → Website content. Replace or unpublish this sample when real news is available.'),
 'RCBC (sample for demo)', 'RCBC admin', now(), now() + interval '1 year', 'published', 'current', 'published')
ON CONFLICT (slug, language) DO NOTHING;
