// Vercel: login e senha simples (HTTP Basic) para todo o site.
// Para trocar sem editar o código, crie as variáveis APP_USER e APP_PASS no painel da Vercel.
export const config = { matcher: '/:path*' };
export default function middleware(request) {
  const USER = (typeof process !== 'undefined' && process.env.APP_USER) || 'tecnico';
  const PASS = (typeof process !== 'undefined' && process.env.APP_PASS) || 'genesys2026';
  const h = request.headers.get('authorization') || '';
  const [tipo, val] = h.split(' ');
  if (tipo === 'Basic' && val) {
    const [u, ...p] = atob(val).split(':');
    if (u === USER && p.join(':') === PASS) return; // liberado
  }
  return new Response('Acesso restrito', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Rota CPFL Monte Aprazivel", charset="UTF-8"' },
  });
}
