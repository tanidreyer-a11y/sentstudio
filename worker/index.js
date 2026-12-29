// Runs only for requests that match no file in dist/ (Cloudflare serves real files first).
// Before this, every unknown URL got the homepage with status 200 (a "soft 404"), which
// search engines treat as thin duplicate pages. Now:
// - app pages that are only built in the browser (cart, login, admin, order and payment
//   pages) still get the app shell, with status 200;
// - everything else gets dist/404.html with status 404.
const APP_ONLY = [/^\/cart\/?$/, /^\/login\/?$/, /^\/admin(\/.*)?$/, /^\/order\/[^/]+\/?$/, /^\/payment\/(success|cancel)\/?$/];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (APP_ONLY.some((re) => re.test(url.pathname))) {
      return env.ASSETS.fetch(new Request(new URL("/spa", url), request));
    }
    const page = await env.ASSETS.fetch(new Request(new URL("/404", url), request));
    return new Response(page.body, {
      status: 404,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
    });
  },
};
