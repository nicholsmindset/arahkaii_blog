import test from 'node:test';
import assert from 'node:assert/strict';
import { clientIp } from '../../src/lib/api-guard.ts';

test('trusted adapter address takes precedence over forwarded headers', () => {
	const request = new Request('https://www.arahkaii.com/api/subscribe', {
		headers: { 'x-forwarded-for': '198.51.100.10, 203.0.113.5' },
	});
	assert.equal(clientIp(request, '203.0.113.5'), '203.0.113.5');
});

test('forwarded address remains a fallback when adapter metadata is unavailable', () => {
	const request = new Request('https://www.arahkaii.com/api/subscribe', {
		headers: { 'x-forwarded-for': '198.51.100.10, 203.0.113.5' },
	});
	assert.equal(clientIp(request), '198.51.100.10');
});

test('real IP is used when no forwarded address is available', () => {
	const request = new Request('https://www.arahkaii.com/api/subscribe', {
		headers: { 'x-real-ip': '198.51.100.10' },
	});
	assert.equal(clientIp(request), '198.51.100.10');
});
