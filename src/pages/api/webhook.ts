import type { APIRoute } from 'astro';
import crypto from 'node:crypto';

const getSignatureHeader = (request: Request) =>
  request.headers.get('x-signature') ??
  request.headers.get('x-webhook-signature') ??
  '';

const verifySignature = (payload: unknown, secret: string, signature: string) => {
  if (!signature) return false;

  const expected = `sha256=${crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex')}`;

  try {
    return crypto.timingSafeEqual(
      Buffer.from(expected),
      Buffer.from(signature)
    );
  } catch {
    return false;
  }
};

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      ok: true,
      message: 'Webhook endpoint active',
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  const contentType = request.headers.get('content-type') ?? '';
  const signature = getSignatureHeader(request);
  const secret = import.meta.env.WEBHOOK_SECRET ?? '';

  let payload: unknown;

  try {
    payload = contentType.includes('application/json')
      ? await request.json()
      : JSON.parse(await request.text());
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  if (secret && !verifySignature(payload, secret, signature)) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid webhook signature' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      message: 'Webhook received',
      data: payload,
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
