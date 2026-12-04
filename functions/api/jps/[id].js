// Cloudflare Pages Function: /api/jps/1 ... /api/jps/9
// ตัวกลางดึงข้อมูลกล้องรายเขตจาก JPS Selangor เพื่อเลี่ยงปัญหา CORS ในเบราว์เซอร์
const UPSTREAM = 'https://infobanjirjps.selangor.gov.my/JPSAPI/api/CCTVS/GetCCTVsByDistrict/';
// เว็บอื่นที่อนุญาตให้เรียกตัวกลางนี้ (เช่น GitHub Pages) เพิ่มโดเมนของคุณได้ที่นี่
const ALLOW = ['https://72media.github.io', 'http://127.0.0.1:5500', 'http://localhost:5500'];
const cors = (req) => {
  const o = req.headers.get('origin');
  return o && ALLOW.includes(o) ? { 'access-control-allow-origin': o, vary: 'origin' } : { vary: 'origin' };
};

export async function onRequestGet({ request, params }) {
  const h = cors(request);
  const id = String(params.id || '');
  if (!/^[1-9]$/.test(id)) {
    return new Response(JSON.stringify({ error: 'district must be 1-9' }), {
      status: 400,
      headers: { 'content-type': 'application/json', ...h },
    });
  }
  try {
    let r, lastErr;
    for (let i = 0; i < 2; i++) {
      try {
        r = await fetch(UPSTREAM + id, {
          headers: { accept: 'application/json' },
          signal: AbortSignal.timeout(12000),
          cf: { cacheTtl: 60, cacheEverything: true },
        });
        if (r.ok) break;
        lastErr = new Error('HTTP ' + r.status);
      } catch (e) { lastErr = e; r = null; }
    }
    if (!r || !r.ok) throw lastErr || new Error('upstream');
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
