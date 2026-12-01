-- One clearly marked sample in Admin -> Volunteer Resource Pool so the page
-- can be demonstrated. It is not a real person; archive it when real
-- sign-ups arrive. Left "pending" because verifying needs a matching
-- DCS-Family certificate in the registry.
INSERT INTO volunteer_registrations (name, email, phone, city, languages, certificate, experience, interest, availability, consent_version)
SELECT 'SAMPLE – Demo Volunteer (not a real person)', 'sample.volunteer@example.test', '+60 12-000 0000', 'Kuching',
       'English, Malay', 'SAMPLE-DCSF-0000',
       'Sample entry for demonstration. Has cared for a family member with dementia; comfortable leading small group activities.',
       'Helping at community dementia awareness talks and caregiver support meetings.',
       'Weekends, mornings', 'sample-demo'
WHERE NOT EXISTS (SELECT 1 FROM volunteer_registrations WHERE email = 'sample.volunteer@example.test');
