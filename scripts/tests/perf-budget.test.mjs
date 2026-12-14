import test from 'node:test';
import assert from 'node:assert/strict';
import { median } from '../lib/perf-budget.mjs';

test('median averages the two middle values for an even run count', () => {
	assert.equal(median([2, 10, 4, 8]), 6);
});

test('median returns the middle value for an odd run count', () => {
	assert.equal(median([9, 1, 5]), 5);
});

test('median does not mutate the measured runs', () => {
	const runs = [10, 2, 6, 4];
	median(runs);
	assert.deepEqual(runs, [10, 2, 6, 4]);
});
