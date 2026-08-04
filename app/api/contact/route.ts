import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

type Payload = Record<string, unknown>;

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

/**
 * Funding application endpoint.
 *
 * The submission is validated and logged server-side. To deliver it to an inbox,
 * plug a provider in where marked below — e.g. Resend, Postmark or SendGrid —
 * and set the credentials in the environment (see .env.example).
 */
export async function POST(request: Request) {
  let body: Payload;

  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: silently accept so bots do not learn they were caught.
  if (str(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name);
  const email = str(body.email);
  const fundingType = str(body.fundingType);
  const amount = str(body.amount);

  const missing = [
    !name && 'name',
    !email && 'email',
    !fundingType && 'funding type',
    !amount && 'amount',
  ].filter(Boolean);

  if (missing.length) {
    return NextResponse.json(
      { error: `Please complete the required fields: ${missing.join(', ')}.` },
      { status: 422 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'That email address does not look right.' },
      { status: 422 },
    );
  }

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name,
    email,
    company: str(body.company),
    phone: str(body.phone),
    fundingType,
    amount,
    message: str(body.message),
  };

  // TODO(integration): forward `enquiry` to the 3C Holdings inbox / CRM.
  // e.g. await resend.emails.send({ to: process.env.CONTACT_INBOX, ... })
  console.info('[3C Holdings] Funding enquiry', enquiry);

  return NextResponse.json({ ok: true });
}
