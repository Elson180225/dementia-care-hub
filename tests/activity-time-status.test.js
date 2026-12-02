import { test } from 'node:test';
import assert from 'node:assert/strict';
import { timeStatus } from '../src/trainer-portal/activityTime.js';

const at = iso => new Date(iso);
const event = { status: 'published', date: '2026-12-10T09:00', endDate: '2026-12-10T12:00', plannedHours: 3 };

test('published activities are Upcoming, In progress or Completed by Malaysia time', () => {
  assert.equal(timeStatus(event, at('2026-12-10T00:59:00Z')), 'upcoming');    // 8:59 am MYT
  assert.equal(timeStatus(event, at('2026-12-10T01:00:00Z')), 'inprogress');  // 9:00 am MYT
  assert.equal(timeStatus(event, at('2026-12-10T04:00:00Z')), 'inprogress');  // 12:00 pm MYT
  assert.equal(timeStatus(event, at('2026-12-10T04:01:00Z')), 'completed');
});

test('stored completed or verified activities still follow the date; no end date uses planned hours', () => {
  assert.equal(timeStatus({ ...event, status: 'completed' }, at('2026-12-11T00:00:00Z')), 'completed');
  assert.equal(timeStatus({ ...event, status: 'verified', endDate: '' }, at('2026-12-10T03:30:00Z')), 'inprogress');
  assert.equal(timeStatus({ ...event, endDate: '' }, at('2026-12-10T04:30:00Z')), 'completed');
});

test('drafts, cancelled and postponed activities keep their own status', () => {
  assert.equal(timeStatus({ ...event, status: 'draft' }, at('2027-01-01T00:00:00Z')), 'draft');
  assert.equal(timeStatus({ ...event, cancelledAt: '2026-12-01' }, at('2026-12-01T00:00:00Z')), 'published');
  assert.equal(timeStatus({ ...event, status: 'archived' }, at('2027-01-01T00:00:00Z')), 'archived');
});
