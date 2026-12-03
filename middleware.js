import { next } from '@vercel/functions';
import { verifyToken } from './lib/token.js';

export const config = {
  matcher: ['/((?!api|access\\.html|favicon\\.png|favicon\\.ico|assets/arena-hero\\.jpg).*)'],
};

const publicPaths = new Set([
  '/',
  '/index.html',
  '/assets/hero-deck/hero-desktop.webp',
  '/assets/hero-deck/hero-mobile.webp',
  '/assets/hero-deck/games-brush.png',
  '/assets/hero-deck/fonts/Barlow-Regular.ttf',
  '/assets/hero-deck/fonts/Barlow-Bold.ttf',
  '/assets/hero-deck/fonts/BarlowCondensed-BlackItalic.ttf',
  '/assets/hero-deck/icons/speed.svg',
  '/assets/hero-deck/icons/agility.svg',
  '/assets/hero-deck/icons/hand.svg',
  '/assets/hero-deck/icons/foot.svg',
  '/assets/hero-deck/icons/iq.svg',
  '/assets/hero-deck/icons/field.svg',
  '/assets/hero-deck/icons/chevron.svg',

  '/site.webmanifest',
  '/assets/site-translations.js',
  '/assets/site-language.js',
  '/assets/site-language.css',
  '/assets/school-home.css',
  '/assets/school-home.js',
  '/assets/interschool-notice.js',
  '/assets/interschool-notice.css',
  '/assets/funding/school.webp',
  '/assets/funding/grants.webp',
  '/assets/funding/foundations.webp',
  '/assets/funding/sponsors.webp',
  '/assets/funding/local.webp',
  '/assets/school-logistics.css',
  '/assets/school-logistics/panorama.webp',
  '/assets/school-logistics/equipment.webp',
  '/assets/school-logistics/school.webp',
  '/assets/school-logistics/pride.webp',
  '/assets/school-calendar.css',
  '/assets/school-calendar.js',
  '/assets/calendar-disclosure.js',
  '/assets/calendar-disclosure.css',
  '/assets/calendar-shared.js',
  '/assets/school-calendar/wristband.webp',
  '/assets/school-calendar/app-phones.webp',
  '/assets/school-calendar/app-ranking.webp',
  '/assets/school-calendar/app-participation.webp',
  '/assets/school-calendar/teammates.webp',
  '/assets/school-calendar/connections.webp',
  '/assets/school-calendar/final.webp',
  '/assets/school-funding.js',
  '/assets/school-funding.css',
  '/assets/school-services.js',
  '/assets/school-services.css',
  '/assets/school-home/arene-avec-reperes.webp',
  '/assets/school-home/action-ecole.webp',
  '/images/branding/les-jeux-purinstinct-ecole-fr.png',
  '/assets/school-home/conference.webp',
  '/assets/school-home/dominique-soucy-conference.webp',
  '/assets/school-home/cliniques.webp',
  '/assets/school-home/formation.webp',
  '/assets/school-home/games.webp',
  '/assets/render-speed.jpg',
  '/assets/render-agility.jpg',
  '/assets/render-hand.jpg',
  '/assets/render-foot.jpg',
  '/assets/render-iq.jpg',
  '/assets/two-screens.css',
  '/assets/home-end-zone.js',
  '/assets/homepage/match.jpg',
  '/assets/homepage/arene.jpg',
  '/pour-les-ecoles.html',
  '/assets/ecoles.css',
  '/assets/games.css',
  '/assets/app-portal.css',
  '/assets/games-menu.js',
  '/assets/app-portal.js',
  '/assets/ecoles-contact.js',
  '/assets/homepage/ecole.png',
  '/assets/homepage/logo.png',
]);

function getCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  const match = header.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  try { return match ? decodeURIComponent(match[1]) : null; } catch { return null; }
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const { pathname } = url;

  // Dedicated games-library access, independent of the organizer email session.
  let gamesPath=pathname;
  try{gamesPath=decodeURIComponent(pathname);}catch{}
  const gamesPage=/^\/jeux(?:\.html|\/.*)?$/i.test(gamesPath);
  const gamesAsset=/^\/assets\/(?:games\/|games-library\.js$|games-library\.css$)/i.test(gamesPath);
  if(gamesPage||gamesAsset){
    const session=getCookie(request,'pig_games');
    const secret=process.env.GAMES_SESSION_SECRET;
    const payload=session&&secret?await verifyToken(session,secret):null;
    if(payload?.purpose==='games-library')return next({headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});
    const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
    if(gamesAsset)return new Response('Access required',{status:401,headers});
    const en=url.searchParams.get('lang')==='en';
    const denied=url.searchParams.get('access')==='denied';
    url.searchParams.delete('access');
    const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const returnTo=escape(url.pathname+url.search);
    return new Response(`<!doctype html><html lang="${en?'en':'fr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${en?'Games — Private access':'Jeux — Accès privé'} | PürInstinct Games</title><style>
    *{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;background:#0a0a0a;color:#f4f4ef;font:16px system-ui,sans-serif;padding:24px}main{width:min(100%,420px);border:1px solid #414141;padding:32px;background:#151515}a{color:#ccff00;text-decoration:none}h1{font-size:clamp(34px,8vw,52px);line-height:1;font-weight:900;font-style:italic;margin:26px 0 12px}p{color:#bbb;line-height:1.45}label{display:block;font-weight:700;margin:24px 0 8px}input{width:100%;font-size:22px;padding:14px;background:#0a0a0a;color:#fff;border:1px solid #777;border-radius:0}input:focus{outline:2px solid #ccff00}button{width:100%;background:#ccff00;color:#0a0a0a;font-size:16px;font-weight:800;border:0;padding:16px;margin-top:14px;cursor:pointer}.brand{font-weight:900;font-style:italic;letter-spacing:.06em}.brand span{color:#ccff00}.error{color:#ff9696}.back{display:inline-block;margin-top:24px;font-size:14px}</style></head><body><main><div class="brand">PÜRINSTINCT <span>GAMES</span></div><h1>${en?'GAMES':'JEUX'}</h1><p>${en?'Enter the access code to open the games library.':'Entre le code d’accès pour ouvrir la bibliothèque des jeux.'}</p><form action="/api/games-access" method="post"><input type="hidden" name="returnTo" value="${returnTo}"><label for="code">${en?'Access code':'Mot de passe'}</label><input id="code" name="code" type="password" inputmode="numeric" required autocomplete="off" maxlength="32" autofocus>${denied?`<p role="alert" class="error">${en?'Incorrect code. Try again.':'Mot de passe incorrect. Réessaie.'}</p>`:''}<button type="submit">${en?'ENTER':'ENTRER'} →</button></form><a class="back" href="/${en?'?lang=en':''}">← ${en?'Back to home':'Retour à l’accueil'}</a></main></body></html>`,{status:200,headers:{...headers,'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'}});
  }
  // Games zone illustrations are shared, non-sensitive public artwork.
  if(/^\/assets\/homepage\/(?:vitesse|agilite|habiletes-manuelles|habiletes-au-pied|game-iq)\.png$/.test(pathname)){
    const token=getCookie(request,'pig_games');
    if(token&&process.env.GAMES_SESSION_SECRET&&(await verifyToken(token,process.env.GAMES_SESSION_SECRET))?.purpose==='games-library')return next();
  }

  // Public TV entry: navigate to the existing read-only screen, never a moderator route.
  if(pathname==='/ecran'||pathname==='/ecran/'){const destination=new URL('https://pi-ecole-test.vercel.app/app/ecran');destination.search=url.search;return new Response(null,{status:307,headers:{Location:destination.href,'Cache-Control':'no-store'}});}
  // Public entry only; legacy nested station/kiosk routes retain their destination.
  if(pathname==='/app'||pathname==='/app/'){const destination=new URL('https://pi-ecole-test.vercel.app/app/ecole/test-remote-horizon/gerer');destination.search=url.search;return new Response(null,{status:307,headers:{Location:destination.href,'Cache-Control':'private, no-store'}});}
  // A cross-origin proxy cannot reuse the visitor's Vercel login cookie.
  // Navigate to the protected origin instead; Vercel authenticates before
  // serving any APP route, asset or API. This is independent of the APP button.
  if (pathname === '/app' || pathname.startsWith('/app/')) {
    const destination = new URL('https://purinstinct-app.vercel.app');
    destination.pathname = pathname;
    destination.search = url.search;
    return new Response(null, { status: 307, headers: { Location: destination.href, 'Cache-Control': 'private, no-store' } });
  }
  // Only public portal pages and their static resources bypass the email gate.
  // Organizer, projection and operational routes keep the existing session check.
  if (publicPaths.has(pathname)) return next();

  const session = getCookie(request, 'pig_session');
  const payload = session ? await verifyToken(session, process.env.AUTH_SECRET) : null;

  if (payload && payload.purpose === 'session') {
    return next();
  }

  const login=new URL('/access.html',request.url);
  if(pathname==='/calendar-admin.html')login.searchParams.set('returnTo',pathname+(url.searchParams.get('lang')==='en'?'?lang=en':''));
  return Response.redirect(login,302);
}
