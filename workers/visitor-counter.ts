/**
 * Privacy-first edge visitor & unique-visitor counter (Cloudflare Worker + KV).
 * Hashes (IP + User-Agent + UTC day) with SHA-256 so no raw PII is ever stored.
 *
 * Bind a KV namespace named `VIEWS_KV` in wrangler.toml, then set
 * `siteConfig.analytics.counterApiUrl` to your deployed Worker URL.
 */
interface KVStore {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  VIEWS_KV: KVStore;
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS });
    }

    const url = new URL(request.url);
    const slug = (url.searchParams.get('slug') || 'home').slice(0, 120);
    const viewsKey = `views:${slug}`;
    const uniqueKey = `unique:${slug}`;

    let views = Number((await env.VIEWS_KV.get(viewsKey)) || '0');
    let unique = Number((await env.VIEWS_KV.get(uniqueKey)) || '0');

    if (request.method === 'POST') {
      views += 1;
      await env.VIEWS_KV.put(viewsKey, String(views));

      const ip = request.headers.get('CF-Connecting-IP') || '0.0.0.0';
      const ua = request.headers.get('User-Agent') || '';
      const day = new Date().toISOString().slice(0, 10);
      const visitorHash = await sha256Hex(`${ip}:${ua}:${day}:${slug}`);
      const seenKey = `seen:${day}:${slug}:${visitorHash}`;

      if (!(await env.VIEWS_KV.get(seenKey))) {
        unique += 1;
        await env.VIEWS_KV.put(uniqueKey, String(unique));
        await env.VIEWS_KV.put(seenKey, '1', { expirationTtl: 86400 });
      }
    }

    return new Response(JSON.stringify({ slug, views, unique }), {
      headers: { ...CORS, 'Content-Type': 'application/json' },
    });
  },
};
