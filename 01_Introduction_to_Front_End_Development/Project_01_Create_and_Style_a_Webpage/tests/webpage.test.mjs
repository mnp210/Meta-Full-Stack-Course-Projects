import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'styles.css'), 'utf8');

test('HTML includes required semantic landmarks and metadata', () => {
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<html lang="en">/i);
  assert.match(html, /<header[\s>]/i);
  assert.match(html, /<main[\s>]/i);
  assert.match(html, /<footer[\s>]/i);
  assert.match(html, /<link rel="stylesheet" href="styles\.css">/);
});

test('HTML includes required bio sections: h1, image, unordered list, ordered list, and profile link', () => {
  assert.match(html, /<h1[^>]*>.*<\/h1>/s);
  assert.match(html, /<img[^>]*src="photo\.svg"[^>]*alt="[^"]+"/);
  assert.match(html, /<ul>[\s\S]*<li>[\s\S]*<\/ul>/);
  assert.match(html, /<ol>[\s\S]*<li>[\s\S]*<\/ol>/);
  assert.match(html, /<a[^>]*href="https:\/\/www\.meta\.com\/"[^>]*>[\s\S]*My Profile[\s\S]*<\/a>/);
});

test('CSS defines responsive layout, box-sizing, and focus-visible styling', () => {
  assert.match(css, /box-sizing:\s*border-box/);
  assert.match(css, /display:\s*grid/);
  assert.match(css, /:focus-visible/);
});
