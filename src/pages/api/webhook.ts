import type { APIContext } from 'astro';
import { getRuntimeEnv } from '../../lib/runtime';

export const prerender = false;

export async function POST(context: APIContext) {
  const env = getRuntimeEnv(context);
  const request = context.request;
  const origin = request.headers.get('origin');
  const requestedOrigin = request.headers.get('x-forwarded-origin') ?? origin;
  const secret = request.headers.get('x-webhook-secret') ?? request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ?? '';

  const allowedOrigin = env.WEBHOOK_ALLOWED_ORIGIN ?? 'https://onlinebandung.com';
  if (requestedOrigin && allowedOrigin !== '*' && !requestedOrigin.startsWith(allowedOrigin)) {
    return new Response(JSON.stringify({ ok: false, error: 'Origin not allowed.' }), {
      status: 403,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  if (env.WEBHOOK_SECRET && secret !== env.WEBHOOK_SECRET) {
    return new Response(JSON.stringify({ ok: false, error: 'Unauthorized.' }), {
      status: 401,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  if (!env.WEBHOOK_TARGET_URL) {
    return new Response(
      JSON.stringify({ ok: false, error: 'WEBHOOK_TARGET_URL is not configured. Set it in Cloudflare env.' }),
      {
        status: 501,
        headers: { 'content-type': 'application/json; charset=utf-8' },
      },
    );
  }

  const body = await request.text();
  const upstreamResponse = await fetch(env.WEBHOOK_TARGET_URL, {
    method: 'POST',
    body,
    headers: {
      'content-type': request.headers.get('content-type') ?? 'application/json; charset=utf-8',
      'x-forwarded-source': env.PUBLIC_SITE_URL ?? 'https://onlinebandung.com',
      'x-webhook-secret': env.WEBHOOK_SECRET ?? '',
    },
  });

  const text = await upstreamResponse.text();

  return new Response(text, {
    status: upstreamResponse.status,
    headers: {
      'content-type': upstreamResponse.headers.get('content-type') ?? 'application/json; charset=utf-8',
    },
  });
}

export async function GET(context: APIContext) {
  const env = getRuntimeEnv(context);
  return new Response(
    JSON.stringify(
      {
        ok: true,
        service: 'webhook',
        configured: Boolean(env.WEBHOOK_TARGET_URL),
        site: env.PUBLIC_SITE_URL,
      },
      null,
      2,
    ),
    {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    },
  );
}
