// Fotos da regularização na nuvem (Vercel Blob).
// Fica atrás do mesmo login do site (middleware.js).
//
// GET    /api/fotos              -> { fotos: {notificacao: [{p,t}]}, status: {notificacao: {t,obs,fotos}} }
// GET    /api/fotos?p=CAMINHO    -> a foto (jpeg)
// POST   /api/fotos?n=NOTIF&id=X (corpo = jpeg)         -> grava a foto
// POST   /api/fotos?n=NOTIF&tipo=status (corpo = json)  -> marca a notificação como finalizada
// DELETE /api/fotos?p=CAMINHO                           -> apaga uma foto
// DELETE /api/fotos?n=NOTIF&tipo=status                 -> desfaz a finalização
import { put, list, del, get } from '@vercel/blob';

// O armazenamento (Blob store) deve ser criado como "Private" na Vercel.
// Se foi criado como "Public", crie a variável BLOB_ACCESS=public.
const ACCESS = process.env.BLOB_ACCESS === 'public' ? 'public' : 'private';
const NOTIF = /^\d{5,7}$/;
const FOTO = /^fotos\/\d{5,7}\/[\w-]{1,60}\.jpg$/;

const json = (d, status = 200) =>
  new Response(JSON.stringify(d), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function listAll(prefix) {
  const out = [];
  let cursor;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

function falha(e) {
  const msg = String(e && e.message || e);
  const semLoja = /token|store|BLOB_READ_WRITE/i.test(msg);
  return json({ erro: semLoja ? 'Armazenamento de fotos não configurado na Vercel (Storage > Blob).' : msg }, semLoja ? 503 : 500);
}

export async function GET(request) {
  try {
    const u = new URL(request.url);
    const p = u.searchParams.get('p');
    if (p) {
      if (!FOTO.test(p)) return json({ erro: 'caminho inválido' }, 400);
      const r = await get(p, { access: ACCESS });
      if (!r || r.statusCode !== 200) return new Response('Foto não encontrada', { status: 404 });
      return new Response(r.stream, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'private, max-age=31536000, immutable' } });
    }
    const [fotos, sts] = await Promise.all([listAll('fotos/'), listAll('status/')]);
    const porN = {};
    for (const b of fotos) {
      if (!FOTO.test(b.pathname)) continue;
      const n = b.pathname.split('/')[1];
      (porN[n] ||= []).push({ p: b.pathname, t: new Date(b.uploadedAt).getTime() });
    }
    for (const n in porN) porN[n].sort((a, b) => a.p.localeCompare(b.p));
    const status = {};
    await Promise.all(sts.map(async b => {
      const n = b.pathname.slice('status/'.length, -'.json'.length);
      if (!NOTIF.test(n)) return;
      try {
        const r = await get(b.pathname, { access: ACCESS, useCache: false });
        if (r && r.statusCode === 200) status[n] = JSON.parse(await new Response(r.stream).text());
      } catch (e) { /* ignora um status ilegível */ }
    }));
    return json({ fotos: porN, status });
  } catch (e) { return falha(e); }
}

export async function POST(request) {
  try {
    const u = new URL(request.url);
    const n = u.searchParams.get('n') || '';
    if (!NOTIF.test(n)) return json({ erro: 'notificação inválida' }, 400);
    if (u.searchParams.get('tipo') === 'status') {
      const b = await request.json().catch(() => ({}));
      const d = { t: Number(b.t) || Date.now(), obs: String(b.obs || '').slice(0, 2000), fotos: Number(b.fotos) || 0 };
      await put(`status/${n}.json`, JSON.stringify(d), {
        access: ACCESS, contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60,
      });
      return json({ ok: true });
    }
    const id = (u.searchParams.get('id') || '').replace(/[^\w-]/g, '').slice(0, 60) || String(Date.now());
    const buf = Buffer.from(await request.arrayBuffer());
    if (!buf.length) return json({ erro: 'foto vazia' }, 400);
    if (buf.length > 4_000_000) return json({ erro: 'foto grande demais' }, 413);
    const pathname = `fotos/${n}/${id}.jpg`;
    // allowOverwrite: se o celular reenviar a mesma foto (sinal caiu no meio), não duplica.
    await put(pathname, buf, { access: ACCESS, contentType: 'image/jpeg', addRandomSuffix: false, allowOverwrite: true });
    return json({ ok: true, p: pathname });
  } catch (e) { return falha(e); }
}

export async function DELETE(request) {
  try {
    const u = new URL(request.url);
    const p = u.searchParams.get('p');
    const n = u.searchParams.get('n') || '';
    if (p) {
      if (!FOTO.test(p)) return json({ erro: 'caminho inválido' }, 400);
      await del(p);
      return json({ ok: true });
    }
    if (NOTIF.test(n) && u.searchParams.get('tipo') === 'status') {
      await del(`status/${n}.json`);
      return json({ ok: true });
    }
    return json({ erro: 'nada para apagar' }, 400);
  } catch (e) { return falha(e); }
}
