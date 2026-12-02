-- Trainer Management is now view-only plus three switches (website, sign-in, can teach).
-- Background (HCP / Non-HCP) is no longer edited there, so it is no longer required
-- for a trainer to appear on the website. Everything else about the view is unchanged.
CREATE OR REPLACE VIEW public_trainers AS SELECT p.id,
 coalesce(p.approved_snapshot->>'name',u.name) AS name,
 p.approved_snapshot->>'city' AS city,p.approved_snapshot->>'language' AS language,
 p.approved_snapshot->>'short_profile' AS short_profile,
 p.approved_snapshot->>'qualifications' AS qualifications,
 p.approved_snapshot->>'experience' AS experience,p.approved_snapshot->>'photo_url' AS photo_url,
 p.certificate_ref,p.healthcare_professional,p.assessment_status,p.teaching_allowed,p.teaching_permissions,
 CASE WHEN p.publish_email AND p.email_consent THEN p.approved_snapshot->>'contact_email' ELSE NULL END AS contact_email,
 CASE WHEN p.publish_phone AND p.phone_consent THEN p.approved_snapshot->>'contact_phone' ELSE NULL END AS contact_phone
 FROM trainer_profiles p JOIN users u ON u.id=p.id
 WHERE p.archived_at IS NULL AND p.approved_snapshot IS NOT NULL AND p.certified_status='certified'
 AND p.listing_status='approved' AND p.listing_consent_at IS NOT NULL;
