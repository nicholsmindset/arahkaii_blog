import type { PostCard } from './articles';

/** A category heading is a promise: never pad a desk with unrelated stories. */
export function selectHomepage(cards: PostCard[]) {
	const latest = [...cards].sort(
		(a, b) => b.date.valueOf() - a.date.valueOf() || a.id.localeCompare(b.id),
	);
	const limits: Record<string, number> = {
		style: 3,
		beauty: 3,
		living: 3,
		dining: 2,
		travel: 2,
		culture: 3,
	};
	const byDesk = new Map<string, PostCard[]>();
	for (const card of latest) {
		const desk = card.category === 'people' ? 'culture' : card.category;
		const limit = limits[desk];
		if (limit === undefined) continue;
		const stories = byDesk.get(desk) ?? [];
		if (stories.length < limit) {
			stories.push(card);
			byDesk.set(desk, stories);
		}
	}
	const desk = (name: string) => byDesk.get(name) ?? [];
	return {
		cover: latest[0],
		latest: latest.slice(0, 6),
		style: desk('style'),
		beauty: desk('beauty'),
		living: desk('living'),
		dining: desk('dining'),
		travel: desk('travel'),
		culture: desk('culture'),
	};
}
