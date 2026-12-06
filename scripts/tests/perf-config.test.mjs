import test from 'node:test';
import assert from 'node:assert/strict';
import { readPerfConfig } from '../lib/perf-config.mjs';

test('performance config defaults to three runs and a 2-second budget', () => {
	assert.deepEqual(readPerfConfig(), { runs: 3, budgetLcpMs: 2000 });
});

test('performance config accepts positive numeric values', () => {
	assert.deepEqual(readPerfConfig({ PERF_RUNS: '5', PERF_LCP_BUDGET_MS: '1800' }), {
		runs: 5,
		budgetLcpMs: 1800,
	});
});

test('performance config rejects zero, fractional and non-numeric runs', () => {
	for (const PERF_RUNS of ['0', '-1', '1.5', 'nope']) {
		assert.throws(() => readPerfConfig({ PERF_RUNS }), /PERF_RUNS must be a positive integer/);
	}
});

test('performance config rejects zero, negative and non-numeric budgets', () => {
	for (const PERF_LCP_BUDGET_MS of ['0', '-1', 'nope']) {
		assert.throws(() => readPerfConfig({ PERF_LCP_BUDGET_MS }), /PERF_LCP_BUDGET_MS must be a positive number/);
	}
});
