import type { APIContext } from 'astro';
import { getRuntimeEnv } from '../../lib/runtime';

export const prerender = false;

export async function GET(context: APIContext) {
  const env = getRuntimeEnv(context);
  const hasKey = Boolean(env.INDEXNOW_KEY?.trim());

  return new Response(
    JSON.stringify(
      {
        ok: true,
        site: env.PUBLIC_SITE_URL,
        keyPresent: hasKey,
        message: hasKey ? 'IndexNow key is configured.' : 'IndexNow key is not configured yet.',
      },
      null,
      2,
    ),
    {
      status: 200,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
    },
  );
}

export async function POST(context: APIContext) {
  const env = getRuntimeEnv(context);
  const request = context.request;
  const body = await request.text();
  const urlParam = new URL(request.url);
  const url = urlParam.searchParams.get('url');
  const key = urlParam.searchParams.get('key');

  if (!env.INDEXNOW_KEY) {
    return new Response(JSON.stringify({ ok: false, error: 'INDEXNOW_KEY is not configured.' }), {
      status: 500,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  if (!url || !key || key !== env.INDEXNOW_KEY) {
    return new Response(JSON.stringify({ ok: false, error: 'Missing or invalid IndexNow parameters.' }), {
      status: 400,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  return new Response(
    JSON.stringify({ ok: true, accepted: true, url, keyPresent: true, payload: body || null }),
    {
      status: 202,
      headers: {
        'content-type': 'application/json; charset=utf-8',
      },
    },
  );
}
