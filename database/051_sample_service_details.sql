-- The sample directory service (042) was given "Example: ..." placeholder text
-- for opening hours, eligibility and fees. Once the sample organisation is
-- turned into a real one (Example only unticked), that text showed publicly.
-- Strip the "Example: " prefix; admins can now edit these in the organisation form.
UPDATE directory_services
SET opening_hours = regexp_replace(opening_hours, '^Example:\s*', ''),
    eligibility   = regexp_replace(regexp_replace(eligibility, '^Example:\s*', ''), '^people', 'People'),
    fees          = initcap(regexp_replace(fees, '^Example:\s*', ''))
WHERE id = '5a3b1e00-0000-4000-8000-000000000002'
  AND (opening_hours LIKE 'Example:%' OR eligibility LIKE 'Example:%' OR fees LIKE 'Example:%');
