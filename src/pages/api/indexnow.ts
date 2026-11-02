import type { APIRoute } from 'astro';

const allowedHosts = ['onlinebandung.com', 'www.onlinebandung.com'];

export const GET: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      ok: true,
      message: 'IndexNow endpoint active',
      timestamp: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  let body: any;

  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  const expectedKey = import.meta.env.INDEXNOW_KEY ?? '';

  if (!body?.url || !body?.key) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Missing url or key' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  if (body.key !== expectedKey) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid IndexNow key' }),
      {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const url = new URL(body.url);

    if (!allowedHosts.includes(url.hostname) && !url.hostname.endsWith('.onlinebandung.com')) {
      return new Response(
        JSON.stringify({ ok: false, error: 'URL host is not allowed' }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid URL' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  return new Response(
    JSON.stringify({
      ok: true,
      message: 'IndexNow accepted',
      url: body.url,
      submittedAt: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
};
