// Plain HTML for each page, written into the raw HTML at build time by scripts/prerender-seo.mjs.
//
// Why: AI crawlers (ChatGPT, Claude, Perplexity) and some search bots don't run JavaScript, so
// before this they only saw a heading and one sentence per page. Everything here is text that
// the real page also shows (or links the real header and footer also carry). React replaces it
// with the full page as soon as the app loads (createRoot in src/main.tsx).
//
// Keep this file free of React and asset imports so the build script can load it. It lives in
// src/ so Tailwind sees the class names below.
import type { Perfume } from "@/data/perfumes";
import { STORES } from "@/data/stores";
import { getProfile } from "@/data/perfume-profiles";
import type { BlogPost } from "@/lib/blog-format";
import { DELIVERY_FEES, DISCLAIMER, WHATSAPP_DISPLAY, designerName, perfumeFaq, productDescription } from "@/lib/seo";

export const esc = (s: unknown) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const SIZES = ["30ml", "50ml", "100ml"] as const;
const WHATSAPP_URL = "https://wa.me/27761328213";

const fromPrice = (p: Perfume) => Math.min(...SIZES.map((s) => p.prices[s]).filter((v): v is number => typeof v === "number"));

const formatDate = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return `${d.getUTCDate()} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const NAV = [
  ["Home", "/"],
  ["Men", "/catalog/men"],
  ["Women", "/catalog/women"],
  ["Exclusive", "/exclusive"],
  ["Craft your own", "/craft-your-own"],
  ["Blog", "/blog"],
  ["Reviews", "/reviews"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Find My Scent", "/quiz"],
] as const;

const link = (href: string, text: string) => `<a href="${esc(href)}" class="text-primary underline">${esc(text)}</a>`;
const list = (items: string[]) => (items.length ? `<ul class="mb-6 list-disc pl-6">${items.map((i) => `<li class="mb-2">${i}</li>`).join("")}</ul>` : "");
const crumbs = (items: [string, string?][]) =>
  `<nav aria-label="Breadcrumb" class="mb-6 font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">${items
    .map(([label, href]) => (href ? `<a href="${esc(href)}">${esc(label)}</a>` : `<span>${esc(label)}</span>`))
    .join(" › ")}</nav>`;

export function header() {
  return `<header class="border-b border-border"><nav aria-label="Main" class="container mx-auto flex flex-wrap gap-4 px-6 py-4 font-sans text-xs uppercase tracking-[0.2em]">${NAV.map(
    ([label, href]) => `<a href="${href}">${label}</a>`,
  ).join("")}</nav></header>`;
}

export function footer(latestPosts: BlogPost[]) {
  const stores = STORES.map((s) => `<li class="mb-2"><strong>${esc(s.name)}</strong>, ${s.lines.map(esc).join(", ")} (${link(s.directionsUrl, "directions")})</li>`).join("");
  return `<footer class="border-t border-border py-12"><div class="container mx-auto px-6 font-body text-base text-muted-foreground">
<h2 class="mb-4 font-display text-xl text-foreground">Scent Studio</h2>
<ul class="mb-6 list-disc pl-6">${stores}</ul>
<p class="mb-2">WhatsApp: ${link(WHATSAPP_URL, WHATSAPP_DISPLAY)} · Email: ${link("mailto:scentstudio.fragrance@gmail.com", "scentstudio.fragrance@gmail.com")} · Instagram: ${link("https://instagram.com/scentstudio_floracentre", "@scentstudio_floracentre")}</p>
<p class="mb-6">Shop: ${link("/catalog/men", "For Him")} · ${link("/catalog/women", "For Her")} · ${link("/exclusive", "Exclusive")} · ${link("/quiz", "Find My Scent")} · ${link("/pricing.md", "Price list")}</p>
${latestPosts.length ? `<p class="mb-2 text-foreground">From the Journal</p>${list(latestPosts.slice(0, 5).map((p) => link(`/blog/${p.slug}`, p.title)))}` : ""}
<p class="font-sans text-[0.7rem] leading-relaxed">${esc(DISCLAIMER)}</p>
</div></footer>`;
}

const shell = (main: string, latestPosts: BlogPost[]) => `${header()}<main class="container mx-auto max-w-3xl px-6 py-16">${main}</main>${footer(latestPosts)}`;

const productItem = (p: Perfume) => `${link(`/perfume/${p.id}`, `Inspired by ${designerName(p)}`)}: ${p.category.toLowerCase()} ${p.gender === "men" ? "men's" : "women's"} oil perfume from R${fromPrice(p)}`;

/** Facts shown across the site (footer, contact page, product FAQs), stated plainly. */
export function keyFacts() {
  return list([
    "Scent Studio makes oil-based, alcohol-free perfumes inspired by well-known designer fragrances.",
    `Prices start at R120 for 30ml; 50ml and 100ml sizes are also available.`,
    `There are two stores in Roodepoort, Johannesburg: ${STORES.map((s) => `${s.name} (${s.lines.join(", ")})`).join(" and ")}.`,
    `Orders are taken on WhatsApp on ${WHATSAPP_DISPLAY}, with free store pickup or nationwide delivery by Aramex (R${DELIVERY_FEES.aramex}) or PostNet (R${DELIVERY_FEES.postnet}).`,
    "Scent Studio is not affiliated with any of the designer brands its fragrances are inspired by.",
  ].map(esc));
}

export function homeHtml(opts: { heading: string; description: string; featured: Perfume[]; posts: BlogPost[] }) {
  return shell(
    `<h1 class="mb-4 font-display text-4xl font-light text-foreground">${esc(opts.heading)}</h1>
<p class="mb-6 font-body text-base text-foreground/90">${esc(opts.description)}</p>
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Scent Studio at a glance</h2>${keyFacts()}
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Shop</h2>${list([
      link("/catalog/men", "Men's fragrances"),
      link("/catalog/women", "Women's fragrances"),
      link("/exclusive", "Exclusive collection (premium and ultra premium)"),
      link("/quiz", "Find My Scent quiz"),
    ])}
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Popular scents</h2>${list(opts.featured.map(productItem))}
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Latest from the Journal</h2>${list(opts.posts.slice(0, 6).map((p) => `${link(`/blog/${p.slug}`, p.title)}: ${esc(p.excerpt)}`))}`,
    opts.posts,
  );
}

export function catalogHtml(opts: { heading: string; description: string; products: Perfume[]; posts: BlogPost[]; crumb: string }) {
  return shell(
    `${crumbs([["Home", "/"], [opts.crumb]])}<h1 class="mb-4 font-display text-4xl font-light text-foreground">${esc(opts.heading)}</h1>
<p class="mb-6 font-body text-base text-foreground/90">${esc(opts.description)}</p>
<p class="mb-6 font-body text-base text-foreground/90">${opts.products.length} fragrances. ${esc(DISCLAIMER)}</p>
${list(opts.products.map(productItem))}`,
    opts.posts,
  );
}

export function blogIndexHtml(opts: { heading: string; description: string; posts: BlogPost[] }) {
  return shell(
    `${crumbs([["Home", "/"], ["Journal"]])}<h1 class="mb-4 font-display text-4xl font-light text-foreground">${esc(opts.heading)}</h1>
<p class="mb-6 font-body text-base text-foreground/90">${esc(opts.description)}</p>
${list(opts.posts.map((p) => `${link(`/blog/${p.slug}`, p.title)} (${formatDate(p.publishedAt)}): ${esc(p.excerpt)}`))}`,
    opts.posts,
  );
}

/** About, contact, reviews, quiz pages: heading, summary and the shop's facts. */
export function infoHtml(opts: { heading: string; description: string; posts: BlogPost[]; crumb: string }) {
  return shell(
    `${crumbs([["Home", "/"], [opts.crumb]])}<h1 class="mb-4 font-display text-4xl font-light text-foreground">${esc(opts.heading)}</h1>
<p class="mb-6 font-body text-base text-foreground/90">${esc(opts.description)}</p>${keyFacts()}`,
    opts.posts,
  );
}

export function productHtml(opts: { perfume: Perfume; heading: string; related: Perfume[]; guides: BlogPost[]; posts: BlogPost[] }) {
  const p = opts.perfume;
  const profile = getProfile(p.id);
  const gender = p.gender === "men" ? "Men" : "Women";
  const notes = profile
    ? `<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Fragrance notes</h2>${list([
        `<strong>Top:</strong> ${esc(profile.notes.top.join(", "))}`,
        `<strong>Heart:</strong> ${esc(profile.notes.middle.join(", "))}`,
        `<strong>Base:</strong> ${esc(profile.notes.base.join(", "))}`,
      ])}`
    : "";
  const prices = SIZES.filter((s) => typeof p.prices[s] === "number")
    .map((s) => `<tr><td class="border-b border-border/60 py-2">${s}</td><td class="border-b border-border/60 py-2">R${p.prices[s]}</td></tr>`)
    .join("");
  const faq = perfumeFaq(p)
    .map((f) => `<div class="mb-6"><dt class="font-display text-lg text-foreground">${esc(f.q)}</dt><dd class="mt-2 font-body text-base text-foreground/85">${esc(f.a)}</dd></div>`)
    .join("");
  return shell(
    `${crumbs([["Home", "/"], [gender, `/catalog/${p.gender}`], [opts.heading]])}<h1 class="mb-4 font-display text-4xl font-light text-foreground">${esc(opts.heading)}</h1>
<p class="mb-6 font-body text-base text-foreground/90">${esc(productDescription(p))}</p>
<p class="mb-6 font-body text-base text-foreground/90">${esc(p.category)} · ${gender}'s fragrance · oil-based, alcohol-free</p>${notes}
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Prices</h2>
<table class="mb-6 w-full"><thead><tr><th class="border-b border-border py-2 text-left">Size</th><th class="border-b border-border py-2 text-left">Price</th></tr></thead><tbody>${prices}</tbody></table>
<p class="mb-6 font-body text-base text-foreground/90">Order on WhatsApp (${link(WHATSAPP_URL, WHATSAPP_DISPLAY)}) or collect in store in Roodepoort. Delivery nationwide by Aramex (R${DELIVERY_FEES.aramex}) or PostNet (R${DELIVERY_FEES.postnet}).</p>
<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Frequently asked questions</h2><dl>${faq}</dl>
${opts.guides.length ? `<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Read more</h2>${list(opts.guides.map((g) => link(`/blog/${g.slug}`, g.title)))}` : ""}
${opts.related.length ? `<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">More ${esc(p.category.toLowerCase())} ${gender.toLowerCase()}'s fragrances</h2>${list(opts.related.map(productItem))}` : ""}
<p class="mt-10 font-sans text-[0.7rem] leading-relaxed text-muted-foreground">${esc(DISCLAIMER)}</p>`,
    opts.posts,
  );
}

/** `bodyHtml` is the post's markdown rendered by the same react-markdown setup the page uses. */
export function postHtml(opts: { post: BlogPost; bodyHtml: string; related: BlogPost[]; posts: BlogPost[] }) {
  const { post } = opts;
  const updated = post.updatedAt && post.updatedAt > post.publishedAt ? ` · Last updated ${formatDate(post.updatedAt)}` : "";
  const faq = post.faq.length
    ? `<section class="mt-14 border-t border-border pt-10"><h2 class="mb-6 font-display text-2xl font-light text-foreground">Frequently asked questions</h2><dl class="space-y-6">${post.faq
        .map((f) => `<div><dt class="font-display text-lg text-foreground">${esc(f.q)}</dt><dd class="mt-2 font-body text-base leading-relaxed text-foreground/85">${esc(f.a)}</dd></div>`)
        .join("")}</dl></section>`
    : "";
  return shell(
    `${crumbs([["Home", "/"], ["Journal", "/blog"], [post.title]])}<article>
<h1 class="mb-3 font-display text-3xl font-light text-foreground md:text-5xl">${esc(post.title)}</h1>
<p class="mb-8 font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground"><time datetime="${esc(post.publishedAt)}">${formatDate(post.publishedAt)}</time>${post.readingTime ? ` · ${esc(post.readingTime)}` : ""} · ${esc(post.author)}${updated}</p>
<div class="blog-content font-body text-base leading-relaxed text-foreground/90 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-light [&_h2]:text-foreground [&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-light [&_h3]:text-primary [&_p]:mb-5 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_strong]:text-foreground [&_em]:text-foreground/80 [&_blockquote]:border-l-2 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted-foreground [&_a]:text-primary [&_a]:underline [&_table]:mb-6 [&_table]:w-full [&_th]:border-b [&_th]:border-border [&_th]:py-2 [&_th]:text-left [&_td]:border-b [&_td]:border-border/60 [&_td]:py-2">${opts.bodyHtml}</div>
${faq}
</article>
${opts.related.length ? `<h2 class="mb-4 mt-10 font-display text-2xl font-light text-foreground">Related reading</h2>${list(opts.related.map((r) => link(`/blog/${r.slug}`, r.title)))}` : ""}
<p class="mt-6 font-body text-base">${link("/catalog/men", "Shop men's fragrances")} · ${link("/catalog/women", "Shop women's fragrances")} · ${link("/quiz", "Find My Scent")}</p>`,
    opts.posts,
  );
}

export function notFoundHtml(posts: BlogPost[]) {
  return shell(
    `<h1 class="mb-4 font-display text-4xl font-light text-foreground">Page not found</h1>
<p class="mb-6 font-body text-base text-foreground/90">This page doesn't exist. Try the ${link("/", "home page")}, ${link("/catalog/men", "men's")} or ${link("/catalog/women", "women's")} fragrances, or ${link("/blog", "the Journal")}.</p>`,
    posts,
  );
}

/** Markdown copy of a post for AI tools (linked from llms.txt). */
export function postMarkdown(post: BlogPost, siteUrl: string) {
  const faq = post.faq.length ? `\n\n## Frequently asked questions\n\n${post.faq.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}` : "";
  return `# ${post.title}

Source: ${siteUrl}/blog/${post.slug}
Published: ${post.publishedAt}${post.updatedAt ? `\nUpdated: ${post.updatedAt}` : ""}
Author: ${post.author}

> ${post.excerpt}

${post.body}${faq}

---
${DISCLAIMER}
`;
}
