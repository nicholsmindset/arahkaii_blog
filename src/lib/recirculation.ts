import type { PostCard } from './articles';

type Topic = { url: string; category: string; tags: string[]; cluster?: string };

/** Prefer a useful continuation: same series, shared subjects, then the desk. */
export function selectReadNext(cards: PostCard[], current: Topic): PostCard | undefined {
	const score = (card: PostCard) =>
		(current.cluster && card.cluster === current.cluster ? 100 : 0) +
		card.tags.filter((tag) => current.tags.includes(tag)).length * 10 +
		(card.category === current.category ? 5 : 0);
	let best: PostCard | undefined;
	let bestScore = -Infinity;
	let bestDate = -Infinity;

	for (const card of cards) {
		if (card.url === current.url) continue;
		const cardScore = score(card);
		const cardDate = card.date.valueOf();
		if (
			!best ||
			cardScore > bestScore ||
			(cardScore === bestScore && cardDate > bestDate) ||
			(cardScore === bestScore && cardDate === bestDate && card.id.localeCompare(best.id) < 0)
		) {
			best = card;
			bestScore = cardScore;
			bestDate = cardDate;
		}
	}

	return best;
}
