-- Two sample service listings under the sample organisation (Kuching Dementia
-- Day Care, from 042), so the directory and Caregiver Support -> Support groups
-- show more than one kind of listing. Each is marked "(sample)" in its name.
-- Skipped if that organisation no longer exists.
INSERT INTO directory_services (id, organisation_id, category, service_type, group_type, description, languages,
  opening_hours, eligibility, fees, source, language, last_reviewed_at, next_review_at, review_status, publication_status)
SELECT v.id::uuid, o.id, v.category, v.service_type, v.group_type, v.description, v.languages,
  v.opening_hours, v.eligibility, v.fees, 'RCBC demonstration listing', 'English', now(), now() + interval '1 year', 'current', 'published'
FROM organisations o
CROSS JOIN (VALUES
  ('5a3b1e00-0000-4000-8000-000000000003', 'support-group', 'Family carers'' support group (sample)', 'NGO / private',
   'Sample listing. A friendly monthly meet-up where family carers share experiences, ask questions and support each other, with a short talk from a dementia care trainer.',
   ARRAY['English','Bahasa Malaysia'], 'First Saturday of each month, 10 am – 12 pm', 'Family members and friends caring for someone living with dementia', 'Free'),
  ('5a3b1e00-0000-4000-8000-000000000004', 'services', 'Caregiver skills training (sample)', NULL,
   'Sample listing. A half-day hands-on session on daily care routines, communication, safety at home and looking after yourself as a carer.',
   ARRAY['English','Bahasa Malaysia','中文'], 'Saturdays by booking, 9 am – 1 pm', 'Family carers and domestic helpers', 'RM 30 per person (subsidised)')
) AS v(id, category, service_type, group_type, description, languages, opening_hours, eligibility, fees)
WHERE o.id = '5a3b1e00-0000-4000-8000-000000000001'
ON CONFLICT (id) DO NOTHING;
