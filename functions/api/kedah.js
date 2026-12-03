// Cloudflare Pages Function: /api/kedah
// ดึงรายชื่อกล้องรัฐเคดาห์สดจาก SPHTN Kedah ผ่านฝั่งเซิร์ฟเวอร์ (เลี่ยง CORS) แคช 60 วินาที
const UPSTREAM = 'https://telemetry.didkedah.gov.my/Map/Station/Camera';
const ALLOW = ['https://72media.github.io', 'http://127.0.0.1:5500', 'http://localhost:5500'];
const cors = (req) => {
  const o = req.headers.get('origin');
  return o && ALLOW.includes(o) ? { 'access-control-allow-origin': o, vary: 'origin' } : { vary: 'origin' };
};

export async function onRequestGet({ request }) {
  const h = cors(request);
  try {
    const r = await fetch(UPSTREAM, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
      cf: { cacheTtl: 60, cacheEverything: true },
    });
    return new Response(r.body, {
      status: r.status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=60', ...h },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'upstream unreachable' }), {
      status: 502,
      headers: { 'content-type': 'application/json', ...h },
    });
  }
}
