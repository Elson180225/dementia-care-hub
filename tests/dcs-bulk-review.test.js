import test from 'node:test';
import assert from 'node:assert/strict';
import { bulkReviewChoices } from '../shared/dcs-registry.js';

const a = '11111111-1111-4111-8111-111111111111';
const b = '22222222-2222-4222-8222-222222222222';

test('bulk approval verifies, records consent and approves display with one note', () => {
  const { ids, choices } = bulkReviewChoices({ ids: [a, b, a], consent_note: ' Batch 3 registration form ', confirmed: true });
  assert.deepEqual(ids, [a, b]);
  assert.deepEqual(choices, { verified: true, public_consent: true, approved_public_display: true, consent_note: 'Batch 3 registration form' });
});

test('bulk approval needs a confirmation, a consent note and valid records', () => {
  assert.throws(() => bulkReviewChoices({ ids: [a], consent_note: 'Form', confirmed: false }), /Confirm that every selected record/);
  assert.throws(() => bulkReviewChoices({ ids: [a], consent_note: '  ', confirmed: true }), /Document public consent/);
  assert.throws(() => bulkReviewChoices({ ids: [], consent_note: 'Form', confirmed: true }), /between 1 and 100/);
  assert.throws(() => bulkReviewChoices({ ids: ['not-an-id'], consent_note: 'Form', confirmed: true }), /Invalid record/);
  const many = Array.from({ length: 101 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`);
  assert.throws(() => bulkReviewChoices({ ids: many, consent_note: 'Form', confirmed: true }), /between 1 and 100/);
});
