// Articles segment — every published post, pillar guides weighted highest.
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/articles';
import { urlset } from '../lib/sitemap';

export const prerender = true;

export const GET: APIRoute = async () => {
	const posts = await getPosts();
	return urlset(
		posts
			.map((post) => ({
				path: `/${post.data.category}/${post.id.split('/').pop()}/`,
				lastmod: post.data.updatedDate ?? post.data.date,
				changefreq: 'weekly' as const,
				priority: post.data.isPillar ? 0.9 : 0.7,
			})),
	);
};
