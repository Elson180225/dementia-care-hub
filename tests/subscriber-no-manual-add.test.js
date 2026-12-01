import test from 'node:test';
import assert from 'node:assert/strict';
import { recordTypes } from '../shared/admin-records.js';

test('subscribers can only be added through the website sign-up', () => {
  assert.equal(recordTypes.subscribers.readonlyCreate, true);
  assert.equal(recordTypes.enquiries.readonlyCreate, true);
});
