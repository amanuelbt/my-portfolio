import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateScrollProgress, resolveActiveSection } from './nav-utils.js';

const sampleSections = [
  { id: 'home', top: 0 },
  { id: 'about', top: 760 },
  { id: 'skills', top: 1420 },
  { id: 'projects', top: 2040 },
  { id: 'contact', top: 3100 },
];

test('calculateScrollProgress clamps between 0 and 1 and handles short pages', () => {
  assert.equal(calculateScrollProgress(0, 3000, 900), 0);
  assert.equal(calculateScrollProgress(1050, 3000, 900), 0.5);
  assert.equal(calculateScrollProgress(2500, 3000, 900), 1);
  assert.equal(calculateScrollProgress(-50, 3000, 900), 0);
  assert.equal(calculateScrollProgress(100, 900, 900), 0);
});

test('resolveActiveSection highlights home near top and contact at bottom', () => {
  assert.equal(resolveActiveSection(sampleSections, 0, 80, 900, 3800), 'home');
  assert.equal(resolveActiveSection(sampleSections, 12, 80, 900, 3800), 'home');
  assert.equal(resolveActiveSection(sampleSections, 2890, 80, 900, 3800), 'contact');
});

test('resolveActiveSection tracks intermediate sections below sticky header', () => {
  assert.equal(resolveActiveSection(sampleSections, 650, 80, 900, 3800), 'about');
  assert.equal(resolveActiveSection(sampleSections, 1300, 80, 900, 3800), 'skills');
  assert.equal(resolveActiveSection(sampleSections, 1950, 80, 900, 3800), 'projects');
});
