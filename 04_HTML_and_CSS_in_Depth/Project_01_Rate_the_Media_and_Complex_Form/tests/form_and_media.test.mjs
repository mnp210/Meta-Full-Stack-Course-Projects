import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validateSignupPayload } = require('../app.js');

const dir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

test('HTML includes video, audio, datalist, and fieldset semantics', () => {
  assert.match(html, /<video\b/);
  assert.match(html, /<audio\b/);
  assert.match(html, /<datalist id="ratings">/);
  assert.match(html, /<datalist id="branches">/);
  assert.match(html, /<fieldset>/);
});

test('validateSignupPayload accepts valid submission and rejects mismatches', () => {
  const ok = validateSignupPayload({
    username: 'amina',
    email: 'amina@example.com',
    password: 'Password1',
    confirmPassword: 'Password1',
    location: 'Chicago',
    terms: true,
  });
  assert.equal(ok.valid, true);

  const bad = validateSignupPayload({
    username: 'am',
    email: 'invalid',
    password: 'short',
    confirmPassword: 'other',
    location: '',
    terms: false,
  });
  assert.equal(bad.valid, false);
  assert.equal(bad.errors.length, 6);
});
