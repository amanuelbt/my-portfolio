import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './contact-validation.js';

test('rejects empty contact form fields', () => {
  const result = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('rejects invalid email format and short message', () => {
  const result = validateContactForm({
    name: 'Ada',
    email: 'not-an-email',
    message: 'Too short',
  });
  assert.equal(result.valid, false);
  assert.equal(result.errors.name, undefined);
  assert.equal(result.errors.email, 'Please enter a valid email address.');
  assert.equal(result.errors.message, 'Message must be at least 10 characters.');
});

test('accepts valid contact submission and trims whitespace', () => {
  const result = validateContactForm({
    name: '  Ada Lovelace  ',
    email: '  ada@example.com ',
    message: '  Hello Amanuel, I really enjoyed looking through your portfolio projects!  ',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.deepEqual(result.sanitized, {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    message: 'Hello Amanuel, I really enjoyed looking through your portfolio projects!',
  });
});
