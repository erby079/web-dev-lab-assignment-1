import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateLab2Rubric, validateLab2Contact } from './lab2Data';
import {
  DEFAULT_LAB2_REPO_CONFIG,
  generateLab2Css,
  generateLab2Html,
  generateLab2PushScript,
  generateLab2Readme,
  getLab2RepoFiles,
} from './lab2RepoGenerator';
import { LAB2_PROFILE_SVG } from './lab2SvgAsset';

test('validateLab2Contact rejects empty/invalid inputs and accepts valid messages', () => {
  assert.equal(validateLab2Contact({ name: 'A', email: 'a@b.com', message: 'Valid msg' }).valid, false);
  assert.equal(validateLab2Contact({ name: 'Bablu', email: 'bad-email', message: 'Valid msg' }).valid, false);
  assert.equal(validateLab2Contact({ name: 'Bablu', email: 'erby079@gmail.com', message: 'Hi' }).valid, false);
  assert.equal(
    validateLab2Contact({
      name: 'Bablu Kumar',
      email: 'erby079@gmail.com',
      message: 'Testing Lab Assignment 2 contact form.',
    }).valid,
    true
  );
});

test('generated Lab 2 HTML, external CSS, and README satisfy all 5 rubric criteria with lowercase paths', () => {
  const html = generateLab2Html(DEFAULT_LAB2_REPO_CONFIG);
  const css = generateLab2Css();
  const readme = generateLab2Readme(DEFAULT_LAB2_REPO_CONFIG);
  const files = getLab2RepoFiles(DEFAULT_LAB2_REPO_CONFIG);

  const rubric = evaluateLab2Rubric(html, css, readme);
  assert.equal(rubric.length, 5);
  for (const item of rubric) {
    assert.equal(item.passed, true, `Rubric failed: ${item.criteria}`);
  }

  // Enforce guideline: lowercase file names (except README.md) and no spaces
  for (const file of files) {
    assert.equal(/\s/.test(file.path), false, `Whitespace in filename: ${file.path}`);
    if (file.path !== 'README.md') {
      assert.equal(file.path, file.path.toLowerCase(), `Non-lowercase filename: ${file.path}`);
    }
  }

  assert.match(readme, /https:\/\/github\.com\/erby079\/web-dev-lab-assignment-2/);
  assert.match(readme, /all sections are styled/i);
});

test('generated Lab 2 push script targets erby079/web-dev-lab-assignment-2', () => {
  const script = generateLab2PushScript(DEFAULT_LAB2_REPO_CONFIG);
  assert.match(script, /https:\/\/github\.com\/erby079\/web-dev-lab-assignment-2\.git/);
  assert.match(script, /index\.html/);
  assert.match(script, /style\.css/);
  assert.match(script, /images\/profile\.svg/);
  assert.match(script, /README\.md/);
});

test('profile SVG is well-formed XML with zero duplicate attributes', () => {
  assert.ok(LAB2_PROFILE_SVG.startsWith('<svg') && LAB2_PROFILE_SVG.trim().endsWith('</svg>'));
  const tagMatches = LAB2_PROFILE_SVG.matchAll(/<([a-zA-Z][\w:-]*)\s+([^>]+)>/g);
  for (const match of tagMatches) {
    const attrs = match[2];
    const seen = new Set<string>();
    for (const attr of attrs.matchAll(/([a-zA-Z_:][\w:.-]*)\s*=/g)) {
      const name = attr[1];
      assert.equal(seen.has(name), false, `Duplicate attribute "${name}" in profile SVG`);
      seen.add(name);
    }
  }
});
