import test from 'node:test';
import assert from 'node:assert/strict';
import { isSuccessfulSubscriptionResponse } from '../../src/lib/newsletter.ts';

test('newsletter success requires an explicit JSON confirmation', async () => {
	assert.equal(await isSuccessfulSubscriptionResponse(Response.json({ ok: true })), true);
	assert.equal(await isSuccessfulSubscriptionResponse(Response.json({ ok: false })), false);
	assert.equal(await isSuccessfulSubscriptionResponse(new Response('<html>fallback</html>', { status: 200 })), false);
});

test('newsletter errors are never treated as successful', async () => {
	assert.equal(await isSuccessfulSubscriptionResponse(Response.json({ ok: true }, { status: 502 })), false);
});
