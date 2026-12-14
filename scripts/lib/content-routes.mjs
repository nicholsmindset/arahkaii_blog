/** Return the public route key generated for a post. */
export function canonicalPostPath(category, slug) {
	return category && slug ? `/${category}/${slug}/` : null;
}
