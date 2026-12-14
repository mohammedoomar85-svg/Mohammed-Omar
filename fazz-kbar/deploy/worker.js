// «قيد التحقيق» site worker: serves the files of fazz-kbar/dist from the KV namespace bound as SITE.
// The files are uploaded by deploy/deploy.mjs (wrangler's asset upload does not work from every network).
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  webp: 'image/webp', ico: 'image/x-icon', bin: 'application/octet-stream', webmanifest: 'application/manifest+json', txt: 'text/plain; charset=utf-8' };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    let path = decodeURIComponent(url.pathname);
    if (path.includes('..')) return new Response('Bad request', { status: 400 });
    // /play/107 → /play/107/ so relative links (data/…) work
    const last = path.split('/').pop();
    if (path !== '/' && !last.includes('.') && !path.endsWith('/')) return Response.redirect(url.origin + path + '/' + url.search, 301);
    if (path.endsWith('/')) path += 'index.html';
    const key = path.slice(1);
    const { value, metadata } = await env.SITE.getWithMetadata(key, { type: 'stream', cacheTtl: 300 });
    if (value === null) {
      const nf = await env.SITE.get('404.html', { type: 'stream' });
      return new Response(nf || 'الصفحة مو موجودة', { status: 404, headers: { 'content-type': TYPES.html } });
    }
    const ext = key.split('.').pop().toLowerCase();
    const h = new Headers({ 'content-type': TYPES[ext] || 'application/octet-stream', 'x-content-type-options': 'nosniff' });
    // Pages change with each deploy; images and encrypted case files are named by content and version.
    h.set('cache-control', ext === 'html' || ext === 'js' || ext === 'css' ? 'no-cache' : 'public, max-age=86400');
    if (metadata && metadata.etag) h.set('etag', metadata.etag);
    if (key.startsWith('admin/') || key.startsWith('play/') || key.startsWith('order/')) h.set('x-robots-tag', 'noindex');
    return new Response(request.method === 'HEAD' ? null : value, { headers: h });
  },
};
