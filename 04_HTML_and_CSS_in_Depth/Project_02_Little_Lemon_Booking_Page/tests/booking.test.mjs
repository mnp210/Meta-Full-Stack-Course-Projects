import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validateBooking } = require('../booking.js');

test('validateBooking rejects past dates and invalid guest counts', () => {
  const past = validateBooking(
    { date: '2020-01-01', people: 2, location: 'Downtown', email: 'a@b.com' },
    '2026-12-14'
  );
  assert.equal(past.ok, false);
  assert.match(past.message, /past/i);

  const tooMany = validateBooking(
    { date: '2026-12-20', people: 15, location: 'Downtown', email: 'a@b.com' },
    '2026-12-14'
  );
  assert.equal(tooMany.ok, false);
});

test('validateBooking accepts valid future reservation', () => {
  const valid = validateBooking(
    { date: '2026-12-20', people: 4, location: 'Outdoor Patio', email: 'guest@example.com' },
    '2026-12-14'
  );
  assert.equal(valid.ok, true);
  assert.match(valid.message, /4 guest\(s\)/);
});
