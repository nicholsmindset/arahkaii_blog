import type { APIRoute } from 'astro';
import {
	isSameOrigin,
	withinRateLimit,
	clientIp,
	providerRequestSignal,
} from '../../lib/api-guard';

export const prerender = false;
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const clean = (value: FormDataEntryValue | null, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const noStore = (body: BodyInit | null, status: number, headers: Record<string, string> = {}) => new Response(body, {
	status,
	headers: { 'Cache-Control': 'no-store', ...headers },
});

export const POST: APIRoute = async ({ request, clientAddress }) => {
	if (!isSameOrigin(request)) return noStore('Forbidden', 403);
	if (!withinRateLimit(`contact:${clientIp(request, clientAddress)}`, 3, 60_000)) {
		return noStore('Too many requests — please try again shortly.', 429);
	}
	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return noStore('Invalid form submission.', 400);
	}
	if (clean(form.get('bot-field'), 200)) return noStore(null, 303, { Location: '/contact?sent=1' });
	const name = clean(form.get('name'), 120);
	const email = clean(form.get('email'), 254).toLowerCase();
	const subject = clean(form.get('subject'), 160) || 'Website enquiry';
	const message = clean(form.get('message'), 8000);
	if (!name || !EMAIL_PATTERN.test(email) || message.length < 10) return noStore('Please complete the required fields.', 422);

	const apiKey = import.meta.env.RESEND_API_KEY;
	const to = import.meta.env.CONTACT_TO_EMAIL ?? 'onnifyworks@gmail.com';
	const from = import.meta.env.CONTACT_FROM_EMAIL ?? 'Arahkaii Website <website@arahkaii.com>';
	if (!apiKey) return noStore('Contact delivery is not configured. Please email onnifyworks@gmail.com.', 503);
	let response: Response;
	try {
		response = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			signal: providerRequestSignal(),
			headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({ from, to: [to], reply_to: email, subject: `[Arahkaii] ${subject}`, text: `From: ${name} <${email}>\n\n${message}` }),
		});
	} catch (error) {
		console.error('Contact delivery unavailable', error);
		return noStore('Delivery failed. Please email onnifyworks@gmail.com.', 502);
	}
	if (!response.ok) {
		console.error('Contact delivery failed', response.status, await response.text());
		return noStore('Delivery failed. Please email onnifyworks@gmail.com.', 502);
	}
	return noStore(null, 303, { Location: '/contact?sent=1' });
};

export const ALL: APIRoute = () => noStore('Method not allowed', 405);
