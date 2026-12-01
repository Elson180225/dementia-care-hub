import test from 'node:test';
import assert from 'node:assert/strict';
import { searchOptions } from '../shared/dcs-registry.js';

const options = query => searchOptions(new URLSearchParams(query));

test('attendance year accepts a 4-digit year or blank', () => {
  assert.equal(options('year=2026').year, '2026');
  assert.equal(options('').year, '');
});

test('a bad attendance year gives a clear message', () => {
  for (const year of ['as', '20', '0999', '20261']) {
    assert.throws(() => options('year=' + year), /Attendance year must be a 4-digit year, for example 2026\./);
  }
});
