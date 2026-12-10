/**
 * Count inbound canonical article links by their category/slug route.
 *
 * Slugs are only unique within a category route, so using the slug alone can
 * credit a link to the wrong article when two desks publish the same slug.
 */
export function countInboundLinks(posts) {
	const routeByPath = new Map(posts.map((post) => [`/${post.category}/${post.slug}`, post]));
	const inbound = new Map();

	for (const source of posts) {
		const links = [...source.body.matchAll(/\]\((\/[^)#?\s]+)/g)].map((match) => match[1].replace(/\/$/, ''));
		for (const link of links) {
			const target = routeByPath.get(link);
			if (target && target !== source) {
				const route = `/${target.category}/${target.slug}`;
				inbound.set(route, (inbound.get(route) ?? 0) + 1);
			}
		}
	}

	return inbound;
}
