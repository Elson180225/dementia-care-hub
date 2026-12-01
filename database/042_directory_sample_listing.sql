-- 1. Permanently remove the three Team 11 demonstration organisations (from
--    017) and their service listings. They were archived and never public.
--    An organisation still used as an activity organiser is kept.
DELETE FROM directory_services s
 USING organisations o
 WHERE s.organisation_id = o.id
   AND o.is_example
   AND o.id IN ('e1100000-0000-4000-8000-000000000001','e1100000-0000-4000-8000-000000000002','e1100000-0000-4000-8000-000000000003')
   AND NOT EXISTS (SELECT 1 FROM activities a WHERE a.organiser_id = o.id);
DELETE FROM organisations o
 WHERE o.is_example
   AND o.id IN ('e1100000-0000-4000-8000-000000000001','e1100000-0000-4000-8000-000000000002','e1100000-0000-4000-8000-000000000003')
   AND NOT EXISTS (SELECT 1 FROM activities a WHERE a.organiser_id = o.id)
   AND NOT EXISTS (SELECT 1 FROM directory_services s WHERE s.organisation_id = o.id);

-- 2. Show example listings publicly. Every public directory card labels them
--    "Example only", so visitors can tell they are not real services.
CREATE OR REPLACE VIEW published_directory AS
 SELECT s.id, o.id AS organisation_id, o.name, o.category AS organisation_type, s.category, s.service_type,
  ARRAY[s.service_type] AS services, s.group_type, s.description, s.description AS specialist_field,
  coalesce(nullif(s.address,''),o.address) AS address,
  coalesce(nullif(s.city,''),o.city) AS city, coalesce(nullif(s.state,''),o.state) AS state,
  coalesce(nullif(s.postcode,''),o.postcode) AS postcode, o.phone, o.email, o.website,
  s.languages, s.opening_hours, s.eligibility, s.fees, s.accepting_volunteers, s.volunteer_details,
  s.category='support-group' AS support_group, s.source, s.source_url, s.language, s.last_reviewed_at,
  s.review_status, o.is_example
 FROM directory_services s JOIN organisations o ON o.id=s.organisation_id
 WHERE s.publication_status='published' AND s.review_status<>'archived'
  AND o.publication_status='published' AND o.review_status<>'archived';

-- 3. One clearly labelled sample listing so the directory pages show how a
--    service appears. No real contact details.
INSERT INTO organisations (id, is_example, name, category, city, state, source, language,
  last_reviewed_at, next_review_at, review_status, publication_status)
VALUES ('5a3b1e00-0000-4000-8000-000000000001', true, 'SAMPLE – Kuching Dementia Day Care (demonstration only)',
  'NGO / community organisation', 'Kuching', 'Sarawak', 'RCBC demonstration listing', 'English',
  now(), now() + interval '1 year', 'current', 'published')
ON CONFLICT (id) DO NOTHING;

INSERT INTO directory_services (id, organisation_id, category, service_type, description, languages,
  opening_hours, eligibility, fees, source, language, last_reviewed_at, next_review_at, review_status, publication_status)
VALUES ('5a3b1e00-0000-4000-8000-000000000002', '5a3b1e00-0000-4000-8000-000000000001', 'services', 'Day care',
  'This is a sample listing that shows how a service appears in the directory. It is not a real service, so please do not contact or visit it.',
  ARRAY['English','Bahasa Malaysia'], 'Example: Monday to Friday, 9 am – 5 pm',
  'Example: people living with dementia and their family carers', 'Example: free',
  'RCBC demonstration listing', 'English', now(), now() + interval '1 year', 'current', 'published')
ON CONFLICT (id) DO NOTHING;
