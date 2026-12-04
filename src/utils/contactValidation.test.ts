import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from './contactValidation';

test('accepts valid contact form inputs', () => {
  const result = validateContactForm({
    name: 'Aarav Nair',
    email: 'aarav.nair@example.com',
    message: 'Interested in collaborating on your FastAPI backend project.',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('rejects empty fields with specific messages', () => {
  const result = validateContactForm({
    name: '   ',
    email: '',
    message: '\n ',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, 'Please enter your name.');
  assert.equal(result.errors.email, 'Please enter your email address.');
  assert.equal(result.errors.message, 'Please enter a message.');
});

test('rejects single-character name and short message', () => {
  const result = validateContactForm({
    name: 'L',
    email: 'logesh@example.com',
    message: 'Hello!',
  });
  assert.equal(result.isValid, false);
  assert.equal(result.errors.name, 'Name must be at least 2 characters.');
  assert.equal(result.errors.message, 'Message should be at least 10 characters.');
});

test('rejects malformed email addresses', () => {
  const cases = ['plainaddress', 'user@domain', 'user@.com', 'user name@domain.com'];
  for (const badEmail of cases) {
    const result = validateContactForm({
      name: 'Priya',
      email: badEmail,
      message: 'Valid length inquiry message here.',
    });
    assert.equal(result.isValid, false);
    assert.equal(result.errors.email, 'Please enter a valid email address.');
  }
});
