import test from 'node:test';
import assert from 'node:assert/strict';
import { countInboundLinks } from '../lib/content-validation.mjs';

test('inbound links resolve by category and slug, not slug suffix alone', () => {
	const style = { category: 'style', slug: 'shared-guide', body: '' };
	const beauty = { category: 'beauty', slug: 'shared-guide', body: '' };
	const source = {
		category: 'living',
		slug: 'source',
		body: 'See [the style desk](/style/shared-guide/) and [the beauty desk](/beauty/shared-guide/).',
	};

	const inbound = countInboundLinks([style, beauty, source]);
	assert.equal(inbound.get('/style/shared-guide'), 1);
	assert.equal(inbound.get('/beauty/shared-guide'), 1);
});

test('self-links do not satisfy the inbound-link requirement', () => {
	const post = { category: 'living', slug: 'quiet-room', body: '[Read again](/living/quiet-room/)' };
	assert.equal(countInboundLinks([post]).size, 0);
});
