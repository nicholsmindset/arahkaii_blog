/**
 * A subscription is confirmed only when the endpoint returns its explicit
 * success contract. A proxy or error page can otherwise produce a 2xx response
 * that must not be persisted as a successful signup.
 */
export async function isSuccessfulSubscriptionResponse(response: Response): Promise<boolean> {
	if (!response.ok) return false;
	try {
		const body = await response.json();
		return body?.ok === true;
	} catch {
		return false;
	}
}
