-- One clearly marked upcoming sample activity for the demo. It is published,
-- so it appears in Education & Events (admin shows it as "Upcoming") and on the
-- public events page. Unpublish or archive it once real events are listed.
INSERT INTO activities (created_by, title, starts_at, ends_at, type, mode, city, venue, language, audience, description,
                        planned_hours, status, content_approval_status, content_approved_at, published_at, organiser_kind, organiser_name)
SELECT u.id, 'SAMPLE – Caregiver Skills Workshop (demo)', '2027-01-16 09:00+08', '2027-01-16 12:00+08', 'Workshop', 'Physical',
       'Kuching', 'Sample Community Hall, Kuching', 'English', 'Family caregivers',
       'Sample upcoming activity for demonstration only. A hands-on morning on daily care routines, communication and looking after yourself as a caregiver.',
       3, 'published', 'approved', now(), now(), 'rcbc', 'RCBC'
FROM users u
WHERE u.role = 'admin' AND u.enabled
  AND NOT EXISTS (SELECT 1 FROM activities WHERE title = 'SAMPLE – Caregiver Skills Workshop (demo)')
ORDER BY u.id LIMIT 1;
