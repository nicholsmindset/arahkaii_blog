import test from 'node:test';
import assert from 'node:assert/strict';
import { newsletterProvider } from '../../src/lib/newsletter.ts';

test('newsletter provider selection accepts only supported configuration', () => {
	assert.equal(newsletterProvider('mailerlite'), 'mailerlite');
	assert.equal(newsletterProvider('beehiiv'), 'beehiiv');
	assert.equal(newsletterProvider('disabled'), 'disabled');
	assert.equal(newsletterProvider('mailerlitee'), null);
	assert.equal(newsletterProvider(undefined), null);
});
