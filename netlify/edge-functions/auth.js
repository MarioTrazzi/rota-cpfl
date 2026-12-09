// Netlify: login e senha simples (HTTP Basic) para todo o site.
export default async (request, context) => {
  const USER = Netlify.env.get('APP_USER') || 'tecnico';
  const PASS = Netlify.env.get('APP_PASS') || 'genesys2026';
  const h = request.headers.get('authorization') || '';
  const [tipo, val] = h.split(' ');
  if (tipo === 'Basic' && val) {
    const [u, ...p] = atob(val).split(':');
    if (u === USER && p.join(':') === PASS) return context.next();
  }
  return new Response('Acesso restrito', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Rota CPFL Monte Aprazivel", charset="UTF-8"' },
  });
};
export const config = { path: '/*' };
