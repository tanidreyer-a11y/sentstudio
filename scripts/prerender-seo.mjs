// Runs after `vite build`. The site is a single-page app, so every URL used to
// return the same index.html, and Google saw one title for all ~150 pages. This
// writes a copy of index.html per page with that page's own title, description,
// canonical URL, social tags and structured data, plus sitemap.xml.
// Each page's HTML also carries its readable content (article text, product notes, prices, FAQs
// and the header/footer links) so crawlers that don't run JavaScript can read it; see
// src/lib/prerender-html.ts. The Cloudflare Worker serves dist/perfume/x.html at /perfume/x.
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const tmp = join(root, "node_modules", ".seo-prerender");

// 1. Load the catalogue + SEO rules straight from the app's TypeScript sources.
await build({
  stdin: {
    contents: `export { perfumes } from "@/data/perfumes"; export { getProfile } from "@/data/perfume-profiles"; export * from "@/lib/seo"; export * as page from "@/lib/prerender-html"; export { parsePost, isPublished, sortNewestFirst } from "@/lib/blog-format";`,
    resolveDir: root,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  outfile: join(tmp, "seo.mjs"),
  alias: { "@": join(root, "src") },
  logLevel: "warning",
});
const seo = await import(pathToFileURL(join(tmp, "seo.mjs")).href);
const { perfumes, getProfile, page, SITE_URL, STATIC_PAGES, perfumeMeta, perfumeJsonLd, blogMeta, blogJsonLd, siteJsonLd, designerName, DISCLAIMER } = seo;

// 2. Published blog posts from content/blog/*.md (a bad post fails the build loudly).
const blogDir = join(root, "content", "blog");
const blogFiles = (await readdir(blogDir).catch(() => [])).filter((f) => f.endsWith(".md"));
const allPosts = seo.sortNewestFirst(
  await Promise.all(blogFiles.map(async (f) => seo.parsePost(f.replace(/\.md$/, ""), await readFile(join(blogDir, f), "utf8")))),
);
const published = allPosts.filter((p) => seo.isPublished(p));

// 3. Absolute URLs for the per-category product images Vite fingerprinted.
const assets = await readdir(join(dist, "assets"));
const imageFor = (p) => {
  const file = assets.find((a) => a.startsWith(`${p.gender}-${p.category.toLowerCase()}-`) && a.endsWith(".jpeg"));
  return file ? `${SITE_URL}/assets/${file}` : undefined;
};
const defaultImage = (() => {
  const file = assets.find((a) => a.startsWith("hero-perfume-bg-"));
  return file ? `${SITE_URL}/assets/${file}` : undefined;
})();

// 4. Page HTML.
// spa.html exists only if this script already ran on this dist; reuse the untouched copy.
const template = await readFile(join(dist, "spa.html"), "utf8").catch(() => readFile(join(dist, "index.html"), "utf8"));
// Untouched copy for every other URL (cart, admin, order pages): vercel.json rewrites to it.
await writeFile(join(dist, "spa.html"), template);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function renderPage({ title, description, path, body, image, jsonLd = [], type = "website", noindex = false }) {
  const url = `${SITE_URL}${path === "/" ? "/" : path}`;
  const img = image ?? defaultImage;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="Scent Studio" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    img ? `<meta property="og:image" content="${img}" />` : "",
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    img ? `<meta name="twitter:image" content="${img}" />` : "",
    noindex ? `<meta name="robots" content="noindex" />` : "",
    ...[...siteJsonLd(), ...jsonLd].map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`),
  ]
    .filter(Boolean)
    .join("\n    ");

  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta (name="description"|property="og:(title|description|type|image|url)"|name="twitter:(image|title|description)")[^>]*>\s*/g, "")
    .replace("</head>", `    ${head}\n  </head>`);
  if (body) {
    // The page's readable content for crawlers that don't run JavaScript.
    // React replaces it with the real page on load.
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  }
  return html;
}

async function writePage(path, html) {
  const file = path === "/" ? join(dist, "index.html") : join(dist, `${path.replace(/^\//, "")}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const sitemap = [];
const today = new Date().toISOString().slice(0, 10);

// Internal links: which posts link to a product, and which posts are closest to each other.
// Product ids are lowercase slugs (letters, digits, hyphens), so they are safe inside a RegExp.
const productLink = (id) => new RegExp(`/perfume/${id}(?![\\w-])`);
const guidesFor = (p) => published.filter((post) => productLink(p.id).test(post.body)).slice(0, 5);
const productIdsIn = (post) => new Set(perfumes.filter((p) => productLink(p.id).test(post.body)).map((p) => p.id));
// Words every post shares, which say nothing about how close two posts are.
const COMMON = new Set(["south", "africa", "african", "perfume", "perfumes", "fragrance", "fragrances", "johannesburg", "scent", "best", "2026", "2027"]);
const keywordWords = (post) => post.keywords.flatMap((k) => k.toLowerCase().split(/\W+/)).filter((w) => w.length > 3 && !COMMON.has(w));
const relatedPosts = (post) => {
  const ids = productIdsIn(post);
  const words = new Set(keywordWords(post));
  return published
    .filter((o) => o.slug !== post.slug)
    .map((o) => {
      const shared = [...productIdsIn(o)].filter((id) => ids.has(id)).length;
      const kw = keywordWords(o).filter((w) => words.has(w)).length;
      return { o, score: shared * 3 + kw };
    })
    .sort((a, b) => b.score - a.score || b.o.publishedAt.localeCompare(a.o.publishedAt))
    .slice(0, 4)
    .map((x) => x.o);
};
const relatedProducts = (p) =>
  perfumes
    .filter((o) => o.id !== p.id && o.gender === p.gender && o.category === p.category)
    .sort((a, b) => Number(Boolean(getProfile(b.id))) - Number(Boolean(getProfile(a.id))))
    .slice(0, 6);
const featured = perfumes.filter((p) => getProfile(p.id)).slice(0, 12);
const markdownHtml = (md) => renderToStaticMarkup(createElement(ReactMarkdown, { remarkPlugins: [remarkGfm] }, md));

const staticBody = (meta) => {
  const base = { heading: meta.heading ?? meta.title, description: meta.description, posts: published };
  if (meta.path === "/") return page.homeHtml({ ...base, featured });
  if (meta.path === "/catalog/men" || meta.path === "/catalog/women") {
    const gender = meta.path.endsWith("/men") ? "men" : "women";
    return page.catalogHtml({ ...base, crumb: gender === "men" ? "Men" : "Women", products: perfumes.filter((p) => p.gender === gender) });
  }
  // Same rule as src/pages/ExclusivePage.tsx.
  if (meta.path === "/exclusive") return page.catalogHtml({ ...base, crumb: "Exclusive", products: perfumes.filter((p) => (p.prices["30ml"] ?? 0) >= 130) });
  if (meta.path === "/blog") return page.blogIndexHtml(base);
  return page.infoHtml({ ...base, crumb: base.heading });
};

for (const meta of STATIC_PAGES) {
  await writePage(meta.path, renderPage({ ...meta, body: staticBody(meta) }));
  sitemap.push({ loc: meta.path, lastmod: today, priority: meta.path === "/" ? "1.0" : meta.path.startsWith("/catalog") ? "0.9" : "0.6" });
}

for (const p of perfumes) {
  const meta = perfumeMeta(p);
  const image = imageFor(p);
  const body = page.productHtml({ perfume: p, heading: meta.heading, related: relatedProducts(p), guides: guidesFor(p), posts: published });
  await writePage(meta.path, renderPage({ ...meta, body, image, jsonLd: perfumeJsonLd(p, image), type: "product" }));
  sitemap.push({ loc: meta.path, lastmod: today, priority: "0.8" });
}

for (const post of published) {
  const meta = blogMeta(post);
  const image = post.cover ? (post.cover.startsWith("http") ? post.cover : `${SITE_URL}${post.cover}`) : undefined;
  const body = page.postHtml({ post, bodyHtml: markdownHtml(post.body), related: relatedPosts(post), posts: published });
  await writePage(meta.path, renderPage({ ...meta, body, image, type: "article", jsonLd: blogJsonLd(post, image) }));
  // Markdown copy for AI tools, listed in llms.txt.
  await writeFile(join(dist, "blog", `${post.slug}.md`), page.postMarkdown(post, SITE_URL));
  sitemap.push({ loc: meta.path, lastmod: post.updatedAt ?? post.publishedAt, priority: "0.7" });
}

// Unknown URLs: the Worker (worker/index.js) serves this with a real 404 status.
await writeFile(
  join(dist, "404.html"),
  renderPage({ title: "Page not found | Scent Studio", description: "This page doesn't exist.", path: "/404", body: page.notFoundHtml(published), noindex: true }),
);

// 4b. Files for AI assistants (ChatGPT, Perplexity, Claude): a site summary and plain-text prices.
const tiers = [
  ["Standard", 120, 170, 290],
  ["Premium", 150, 200, 330],
  ["Ultra Premium", 200, 270, 490],
];
const tierOf = (p) => tiers.find((t) => t[1] === p.prices["30ml"])?.[0] ?? "Other";
const productLine = (p) =>
  `- [Inspired by ${designerName(p)}](${SITE_URL}/perfume/${p.id}): ${["30ml", "50ml", "100ml"].filter((k) => p.prices[k]).map((k) => `${k} R${p.prices[k]}`).join(", ")}`;
const llms = `# Scent Studio

> Oil-based, alcohol-free perfumes inspired by well-known designer fragrances, made affordable for South Africa. Stores at Flora Shopping Centre (Florida North) and Riverview Shopping Centre (Shop 1, corner Krugerrand and Florin Road, Wilgeheuwel), Roodepoort, Johannesburg. Orders on WhatsApp 076 132 8213; nationwide delivery by Aramex (R99) or PostNet (R109). Prices from R120 for 30ml.

${DISCLAIMER}

## Shop
- [Men's perfumes](${SITE_URL}/catalog/men): ${perfumes.filter((p) => p.gender === "men").length} men's fragrances
- [Women's perfumes](${SITE_URL}/catalog/women): ${perfumes.filter((p) => p.gender === "women").length} women's fragrances
- [Prices](${SITE_URL}/pricing.md): every product and size in plain text
- [Find My Scent](${SITE_URL}/find-my-scent): fragrance matcher

## Guides
Each guide also has a plain markdown copy at the same address with .md added.

${published.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt} ([markdown](${SITE_URL}/blog/${p.slug}.md))`).join("\n")}

## About
- [About](${SITE_URL}/about)
- [Contact and store location](${SITE_URL}/contact)
`;
await writeFile(join(dist, "llms.txt"), llms);
// Every guide in full, in one file, for tools that read llms-full.txt.
await writeFile(join(dist, "llms-full.txt"), `${llms}\n\n${published.map((p) => page.postMarkdown(p, SITE_URL)).join("\n\n")}`);

const pricing = `# Scent Studio prices (South African rand, ${today})

All fragrances are oil-based and inspired by designer scents. Order on WhatsApp 076 132 8213.

| Tier | 30ml | 50ml | 100ml |
|---|---|---|---|
${tiers.map((t) => `| ${t[0]} | R${t[1]} | R${t[2]} | R${t[3]} |`).join("\n")}

Delivery: store pickup free (Flora Shopping Centre, Roodepoort); Aramex R99; PostNet R109.

${tiers
  .map((t) => `## ${t[0]}\n${perfumes.filter((p) => tierOf(p) === t[0]).map(productLine).join("\n")}`)
  .join("\n\n")}
${perfumes.some((p) => tierOf(p) === "Other") ? `\n## Other\n${perfumes.filter((p) => tierOf(p) === "Other").map(productLine).join("\n")}\n` : ""}`;
await writeFile(join(dist, "pricing.md"), pricing);

// 5. sitemap.xml
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap
  .map((u) => `  <url><loc>${SITE_URL}${u.loc === "/" ? "/" : u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(join(dist, "sitemap.xml"), xml);
await rm(tmp, { recursive: true, force: true });

console.log(`[seo] pre-rendered ${STATIC_PAGES.length} pages, ${perfumes.length} perfumes, ${published.length} blog posts (${allPosts.length - published.length} scheduled/draft); sitemap has ${sitemap.length} URLs; wrote llms.txt, llms-full.txt, pricing.md, 404.html and a .md copy of each post`);
