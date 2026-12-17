import app from './.open-next/worker.js';

const canonical = 'www.gullfossiceland.com';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.hostname === 'gullfossiceland.com' ||
        (url.hostname === canonical && url.protocol === 'http:')) {
      // Set the origin only. Keep the path and raw query, including repeated keys.
      url.protocol = 'https:';
      url.hostname = canonical;
      url.port = '';
      return Response.redirect(url.href, 308);
    }

    // Worker-first routing also receives requests that used to bypass Next.js.
    if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/gallery/')) {
      return env.ASSETS.fetch(request);
    }
    return app.fetch(request, env, ctx);
  },
};
