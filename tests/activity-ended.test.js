import test from 'node:test';
import assert from 'node:assert/strict';
import { activityHasEnded } from '../shared/event-registration.js';

const now = Date.parse('2026-12-01T04:00:00Z');

test('past activities count as ended even without a recorded completion', () => {
  assert.equal(activityHasEnded({ starts_at: '2026-05-16T01:00:00Z' }, now), true);
  assert.equal(activityHasEnded({ starts_at: '2026-05-16T01:00:00Z', ends_at: '2026-05-16T05:00:00Z' }, now), true);
});

test('future and still-running activities are not ended', () => {
  assert.equal(activityHasEnded({ starts_at: '2030-12-01T01:00:00Z' }, now), false);
  assert.equal(activityHasEnded({ starts_at: '2026-12-01T02:00:00Z', planned_hours: 4 }, now), false);
  assert.equal(activityHasEnded({ starts_at: '2026-12-01T01:00:00Z', ends_at: '2026-12-01T06:00:00Z' }, now), false);
});

test('activities without a date are never treated as ended', () => {
  assert.equal(activityHasEnded({}, now), false);
});
