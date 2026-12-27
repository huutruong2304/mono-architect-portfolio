import { contactFormSchema } from '@/schemas/contact-form';

const RESEND_URL = 'https://api.resend.com/emails';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = contactFormSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error('Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set');
    return Response.json({ error: 'Contact form is not configured' }, { status: 503 });
  }

  const { name, email, subject, message, source } = result.data;

  try {
    const response = await fetch(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
        to,
        reply_to: email,
        subject: `[Portfolio] ${subject || 'New inquiry'}`,
        text: [`Name: ${name}`, `Email: ${email}`, `Page: ${source ?? '-'}`, '', message].join(
          '\n',
        ),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error('Contact form: Resend responded', response.status, await response.text());
      return Response.json({ error: 'Email could not be sent' }, { status: 502 });
    }
  } catch (error) {
    console.error('Contact form: request to Resend failed', error);
    return Response.json({ error: 'Email could not be sent' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
