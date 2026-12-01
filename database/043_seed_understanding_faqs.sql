-- Copy the Understanding Dementia FAQs into Admin → Content & Resources → FAQs
-- so RCBC can edit, unpublish or add to them. Unchanged entries keep their
-- built-in Malay/Chinese wording and links on the public page.
INSERT INTO faqs (slug, language, question, answer, source, last_reviewed_at, next_review_at, review_status, publication_status) VALUES
 ('ud-faq-01', 'English', 'Is dementia a normal part of ageing?', 'No. Dementia is not a normal part of ageing, although age is a risk factor.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-02', 'English', 'Is dementia the same as Alzheimer''s disease?', 'No. Alzheimer''s disease is one cause of dementia; there are others.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-03', 'English', 'Can dementia be diagnosed through an online questionnaire?', 'No. Diagnosis requires assessment by qualified healthcare professionals.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-04', 'English', 'What should I do if I notice changes?', 'Talk with a healthcare professional, especially when changes are persistent or affect daily life.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-05', 'English', 'Where can caregivers find help?', 'Visit the Find Help and Support section for information about available services.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-06', 'English', 'Can younger people develop dementia?', 'Yes. Dementia can sometimes affect people under 65.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-07', 'English', 'How can I prepare for a healthcare assessment?', 'Write down the changes you have noticed and bring relevant health and medication information.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-08', 'English', 'Can healthy habits guarantee that I will not develop dementia?', 'No. Healthy habits support wellbeing but cannot guarantee prevention.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-09', 'English', 'Where can I learn more about dementia care?', 'Explore the Education & Events section for learning resources and workshops.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published'),
 ('ud-faq-10', 'English', 'Can this website book a medical appointment for me?', 'No. This website provides information and navigation. Contact healthcare providers directly for appointments.', 'Built-in website FAQ', now(), now() + interval '1 year', 'current', 'published')
ON CONFLICT (slug, language) DO NOTHING;
