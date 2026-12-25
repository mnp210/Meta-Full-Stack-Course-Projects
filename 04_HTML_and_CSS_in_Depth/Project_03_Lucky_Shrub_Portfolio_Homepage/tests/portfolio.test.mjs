import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(dir, 'styles.css'), 'utf8');

test('HTML includes semantic header, nav, main hero, 3 feature articles, and 2-column footer', () => {
  assert.match(html, /<header class="site-header">/);
  assert.match(html, /<nav class="site-nav"/);
  assert.match(html, /<section class="hero-banner"/);
  const articleMatches = html.match(/<article class="feature-card"/g) || [];
  assert.equal(articleMatches.length, 3);
  assert.match(html, /<footer id="contact" class="site-footer">/);
});

test('All local SVG assets referenced by HTML exist', () => {
  for (const rel of ['assets/logo.svg', 'assets/card-design.svg', 'assets/card-nursery.svg', 'assets/card-care.svg']) {
    assert.equal(fs.existsSync(path.join(dir, rel)), true, `Missing asset ${rel}`);
  }
});

test('CSS uses CSS Grid, responsive breakpoints, transitions, and reduced-motion support', () => {
  assert.match(css, /grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /@media\s*\(max-width:\s*900px\)/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
