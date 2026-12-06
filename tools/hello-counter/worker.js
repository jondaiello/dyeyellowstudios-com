/*
  "I was here" counter for dyeyellowstudios.com

  Stores exactly one thing: a number. It never reads the visitor's IP,
  sets no cookies, and keeps no record of who clicked.

  GET  /  -> { "count": 427 }   (read the total)
  POST /  -> { "count": 428 }   (add one, return the new total)

  Needs one KV namespace bound to this Worker as COUNTER.

  Built-in limits that also act as the spam cap:
  - KV accepts at most 1 write per second to the same key. A click that
    lands inside that second just gets the current total back.
  - The free plan allows 1,000 KV writes a day, so the most a bot can
    ever add in a day is 1,000.
*/

const ALLOWED_ORIGINS = [
  'https://dyeyellowstudios.com',
  'https://www.dyeyellowstudios.com',
  'http://localhost:8788', // local preview
];

const KEY = 'hello';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Vary': 'Origin',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    let count = Number(await env.COUNTER.get(KEY)) || 0;

    if (request.method === 'POST') {
      // Only count clicks coming from the site itself.
      if (!ALLOWED_ORIGINS.includes(origin)) {
        return new Response('Forbidden', { status: 403, headers: cors });
      }
      try {
        await env.COUNTER.put(KEY, String(count + 1));
        count += 1;
      } catch (e) {
        // Write limit hit: return the current total instead of an error.
      }
    } else if (request.method !== 'GET') {
      return new Response('Method not allowed', { status: 405, headers: cors });
    }

    return new Response(JSON.stringify({ count }), {
      headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });
  },
};
