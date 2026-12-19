import { NextRequest, NextResponse } from 'next/server';

interface InquiryBody {
  names: string;
  email: string;
  date: string;
  venue: string;
  interest: string;
}

function isValidBody(body: unknown): body is InquiryBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.names === 'string' && b.names.trim() !== '' &&
    typeof b.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.date === 'string' && b.date.trim() !== '' &&
    typeof b.venue === 'string' && b.venue.trim() !== '' &&
    typeof b.interest === 'string'
  );
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  if (!isValidBody(body)) {
    return NextResponse.json({ error: 'Missing or invalid required fields' }, { status: 422 });
  }

  // Log inquiry (server console / Vercel Function logs)
  console.log('[Inquiry received]', {
    names: body.names,
    email: body.email,
    date: body.date,
    venue: body.venue,
    interest: body.interest,
    timestamp: new Date().toISOString(),
  });

  // TODO: Send confirmation email via Resend
  // 1. npm install resend
  // 2. Set RESEND_API_KEY and INQUIRY_TO_EMAIL in .env.local (and Vercel env vars)
  // 3. Uncomment and fill in the block below:
  //
  // import { Resend } from 'resend';
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: 'noreply@yourstudio.com',
  //   to: process.env.INQUIRY_TO_EMAIL!,
  //   subject: `New inquiry from ${body.names}`,
  //   text: [
  //     `Names: ${body.names}`,
  //     `Email: ${body.email}`,
  //     `Date: ${body.date}`,
  //     `Venue: ${body.venue}`,
  //     `Interested in: ${body.interest}`,
  //   ].join('\n'),
  // });

  // TODO: Connect schedule/booking API
  // Once you have your scheduling API ready, call it here with the inquiry data
  // so a hold or availability check is triggered automatically.
  // Example:
  // await fetch(process.env.SCHEDULE_API_URL!, {
  //   method: 'POST',
  //   headers: { 'Authorization': `Bearer ${process.env.SCHEDULE_API_KEY}` },
  //   body: JSON.stringify({ date: body.date, ... }),
  // });

  return NextResponse.json({ success: true });
}
