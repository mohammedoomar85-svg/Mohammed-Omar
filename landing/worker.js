// Front door for the main worker. Two sites share it:
//   fizwalaab.com (and www, workers.dev)  → the kids' store, files at the root of landing/dist
//   mnoyfooz.com (and mnoyfooz.fizwalaab.com) → «منو يفوز؟» games site, files in landing/dist/mnoyfooz/
//   www.mnoyfooz.com                      → redirects to mnoyfooz.com
//   tahqeeq.fizwalaab.com                 → «قيد التحقيق» case website (QR codes in the printed boxes), files in landing/dist/tahqeeq/
const SUB = 'mnoyfooz.';
const PREFIX = '/mnoyfooz';
const CASE_SUB = 'tahqeeq.';
const CASE_PREFIX = '/tahqeeq';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'www.mnoyfooz.com') {
      return Response.redirect('https://mnoyfooz.com' + url.pathname + url.search, 301);
    }
    const sub = url.hostname.startsWith(SUB) ? PREFIX : url.hostname.startsWith(CASE_SUB) ? CASE_PREFIX : null;
    if (sub) {
      const PREFIX = sub;
      const inner = new URL(url);
      inner.pathname = PREFIX + url.pathname;
      const res = await env.ASSETS.fetch(new Request(inner, request));
      // Asset redirects (e.g. /play/sullam → /play/sullam/) carry the inner prefix: drop it.
      const loc = res.headers.get('Location');
      if (loc) {
        const to = new URL(loc, inner);
        if (to.pathname.startsWith(PREFIX + '/') || to.pathname === PREFIX) {
          to.pathname = to.pathname.slice(PREFIX.length) || '/';
          to.host = url.host;
          const h = new Headers(res.headers);
          h.set('Location', to.pathname + to.search + to.hash);
          return new Response(res.body, { status: res.status, headers: h });
        }
      }
      return res;
    }
    // The games site is only served on its own subdomain.
    if (url.pathname === PREFIX || url.pathname.startsWith(PREFIX + '/')) {
      return Response.redirect('https://mnoyfooz.fizwalaab.com' + (url.pathname.slice(PREFIX.length) || '/') + url.search, 302);
    }
    if (url.pathname === CASE_PREFIX || url.pathname.startsWith(CASE_PREFIX + '/')) {
      return Response.redirect('https://tahqeeq.fizwalaab.com' + (url.pathname.slice(CASE_PREFIX.length) || '/') + url.search, 302);
    }
    return env.ASSETS.fetch(request);
  },
};
