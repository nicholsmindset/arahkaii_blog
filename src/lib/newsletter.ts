export const NEWSLETTER_PROVIDERS = ['mailerlite', 'beehiiv', 'disabled'] as const;

export type NewsletterProvider = (typeof NEWSLETTER_PROVIDERS)[number];

/** Return only an explicitly supported provider so configuration typos fail closed. */
export function newsletterProvider(value: unknown): NewsletterProvider | null {
	return typeof value === 'string' && NEWSLETTER_PROVIDERS.includes(value as NewsletterProvider)
		? value as NewsletterProvider
		: null;
}
