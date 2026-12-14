import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalPostPath } from '../lib/content-routes.mjs';

test('canonical post paths include the public category and slug', () => {
	assert.equal(canonicalPostPath('style', 'quiet-luxury'), '/style/quiet-luxury/');
});

test('canonical post paths are unavailable until both route parts exist', () => {
	assert.equal(canonicalPostPath(undefined, 'quiet-luxury'), null);
	assert.equal(canonicalPostPath('style', ''), null);
});
