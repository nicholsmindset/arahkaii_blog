/** Parse the environment controls used by the Lighthouse performance gate. */
export function readPerfConfig(env = process.env) {
	const runs = Number(env.PERF_RUNS ?? 3);
	const budgetLcpMs = Number(env.PERF_LCP_BUDGET_MS ?? 2000);
	if (!Number.isInteger(runs) || runs < 1) {
		throw new Error('PERF_RUNS must be a positive integer.');
	}
	if (!Number.isFinite(budgetLcpMs) || budgetLcpMs <= 0) {
		throw new Error('PERF_LCP_BUDGET_MS must be a positive number.');
	}
	return { runs, budgetLcpMs };
}
