import widget from './widget.client.js';

const TOOLS = new Set(['animation-gallery', 'clip-path', 'gsap-animation-gallery', 'grid']);
const EVENTS = new Set(['page', 'view', 'click']);
const DAILY_CAP = 200;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const today = () => new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10);

async function readBody(request) {
  const text = await request.text();
  if (text.length > 1000) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function countEvent(env, body) {
  if (!EVENTS.has(body.e) || !TOOLS.has(body.tool)) return json({ ok: false }, 400);
  await env.DB.prepare(
    'INSERT INTO counts (day, tool, event, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT (day, tool, event) DO UPDATE SET n = n + 1',
  ).bind(today(), body.tool, body.e).run();
  return json({ ok: true });
}

async function signup(env, request, body) {
  // 人でない送り方には、保存せずに成功と同じ答えを返す
  if (body.website || !(body.t >= 2000)) return json({ ok: true });
  const email = String(body.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !TOOLS.has(body.tool)) return json({ ok: false }, 400);
  if (env.RL) {
    const { success } = await env.RL.limit({ key: request.headers.get('cf-connecting-ip') ?? 'local' });
    if (!success) return json({ ok: false }, 429);
  }
  const day = today();
  const used = await env.DB.prepare('SELECT COUNT(*) AS n FROM signups WHERE day = ?1').bind(day).first('n');
  if (used >= DAILY_CAP) return json({ ok: false }, 429);
  await env.DB.prepare('INSERT OR IGNORE INTO signups (email, tool, day) VALUES (?1, ?2, ?3)').bind(email, body.tool, day).run();
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/bet/')) return env.ASSETS ? env.ASSETS.fetch(request) : fetch(request);

    if (url.pathname === '/api/bet/widget.js' && request.method === 'GET') {
      return new Response(env.OFF === '1' ? '' : widget, {
        headers: { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'public, max-age=300' },
      });
    }

    if (request.method !== 'POST' || env.OFF === '1') return json({ ok: false }, 404);
    if (request.headers.get('origin') !== url.origin) return json({ ok: false }, 403);
    const body = await readBody(request);
    if (!body) return json({ ok: false }, 400);

    try {
      if (url.pathname === '/api/bet/event') return await countEvent(env, body);
      if (url.pathname === '/api/bet/signup') return await signup(env, request, body);
    } catch (error) {
      // 入力された値はログに出さない
      console.error('bet-theme: 保存に失敗', error?.name);
      return json({ ok: false }, 500);
    }
    return json({ ok: false }, 404);
  },
};
