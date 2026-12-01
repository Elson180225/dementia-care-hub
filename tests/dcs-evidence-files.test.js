import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEvidenceFiles, publicRecord, maxEvidenceFiles } from '../shared/dcs-registry.js';

const file = n => `/api/files/00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

test('evidence files accept up to 5 private uploads, without duplicates', () => {
  assert.deepEqual(normalizeEvidenceFiles(undefined), []);
  assert.deepEqual(normalizeEvidenceFiles([file(1), file(1), ' ', file(2)]), [file(1), file(2)]);
  assert.equal(normalizeEvidenceFiles(Array.from({ length: maxEvidenceFiles }, (_, i) => file(i))).length, 5);
});

test('evidence files reject outside links, non-lists and more than 5 files', () => {
  assert.throws(() => normalizeEvidenceFiles(['https://example.com/photo.jpg']), /private uploads/);
  assert.throws(() => normalizeEvidenceFiles('/api/files/x'), /list of uploaded files/);
  assert.throws(() => normalizeEvidenceFiles(Array.from({ length: 6 }, (_, i) => file(i))), /up to 5/);
});

test('public register never includes evidence files or private references', () => {
  const shown = publicRecord({ name: 'A', programme: 'DCS-Family', training_location: 'Kuching', attendance_date: '2026-05-16',
    certificate_ref: 'X1', evidence_files: [file(1)], evidence_reference: 'https://drive.example/secret', assessment_reference: 'secret', email: 'a@example.test' });
  assert.equal('evidence_files' in shown, false);
  assert.equal('evidence_reference' in shown, false);
  assert.equal('assessment_reference' in shown, false);
  assert.equal('email' in shown, false);
});
