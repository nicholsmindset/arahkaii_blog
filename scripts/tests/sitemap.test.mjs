import test from 'node:test';
import assert from 'node:assert/strict';
import { sitemapIndex, urlset } from '../../src/lib/sitemap.ts';

test('sitemap responses advertise short browser and longer edge caching', async () => {
	const responses = [urlset([{ path: '/latest/' }]), sitemapIndex(['/sitemap-posts.xml'])];

	for (const response of responses) {
		assert.equal(response.headers.get('content-type'), 'application/xml; charset=utf-8');
		assert.equal(
			response.headers.get('cache-control'),
			'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
		);
		assert.match(await response.text(), /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
	}
});
