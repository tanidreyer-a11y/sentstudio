// Measurement, switched on only by build-time settings (Cloudflare Workers Builds > Variables):
//   VITE_CF_BEACON_TOKEN       Cloudflare Web Analytics site token (cookie-free)
//   VITE_GA_MEASUREMENT_ID     Google Analytics 4 id, e.g. G-XXXXXXX (sets cookies: check your
//                              privacy notice covers it before turning it on)
// With neither set, this does nothing and the site behaves exactly as before.
// GA4 also gets a "whatsapp_click" event for every WhatsApp link, so orders can be attributed.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const addScript = (src: string, attrs: Record<string, string> = {}) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
};

export function initAnalytics() {
  const cfToken = import.meta.env.VITE_CF_BEACON_TOKEN as string | undefined;
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

  if (cfToken) {
    addScript("https://static.cloudflareinsights.com/beacon.min.js", { defer: "", "data-cf-beacon": JSON.stringify({ token: cfToken, spa: true }) });
  }

  if (gaId && /^G-[A-Z0-9]+$/.test(gaId)) {
    addScript(`https://www.googletagmanager.com/gtag/js?id=${gaId}`);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);

    const track = (url: string) => {
      if (!location.pathname.startsWith("/admin")) window.gtag?.("event", "whatsapp_click", { link_url: url, page_path: location.pathname });
    };
    // WhatsApp links...
    document.addEventListener(
      "click",
      (e) => {
        const a = (e.target as Element | null)?.closest?.("a[href*='wa.me/']");
        if (a) track((a as HTMLAnchorElement).href);
      },
      { capture: true },
    );
    // ...and buttons that open WhatsApp (cart checkout, Find My Scent).
    const open = window.open.bind(window);
    window.open = (url?: string | URL, ...rest: [string?, string?]) => {
      if (url && String(url).includes("wa.me/")) track(String(url));
      return open(url, ...rest);
    };
  }
}
