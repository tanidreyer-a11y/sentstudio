// Gate for the weekly blog job: node scripts/check-weekly-post.mjs <slug>
// Exits 1 (do not merge) unless today's research, sources and old-post reviews are on file.
import fs from "node:fs";

const slug = process.argv[2];
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(new Date());
const errors = [];
const read = (path) => (fs.existsSync(path) ? fs.readFileSync(path, "utf8") : (errors.push(`Missing ${path}`), ""));
const links = (text) => [...new Set(text.match(/https?:\/\/[^\s)"'<>|\]]+/g) ?? [])]
  .map((url) => url.replace(/[.,;]+$/, ""))
  .filter((url) => !/^https?:\/\/(www\.)?(scentstudiosa\.co\.za|wa\.me)(\/|$)/.test(url));

if (!slug) {
  console.error("Usage: node scripts/check-weekly-post.mjs <slug>");
  process.exit(1);
}

const post = read(`content/blog/${slug}.md`);
const research = read(`docs/seo/research/${slug}.md`);
const log = read("docs/seo/REVIEW-LOG.md");

if (!research.includes(`Checked: ${today}`)) errors.push(`Research file needs the line "Checked: ${today}"`);
const searches = research.match(/^- Search: .+/gm) ?? [];
if (searches.length < 3) errors.push(`Research file lists ${searches.length} topic searches, needs 3`);

const sources = links(post);
if (sources.length < 2) errors.push(`Post links ${sources.length} outside sources, needs 2`);
const checked = new Set(links(research));
for (const url of sources) if (!checked.has(url)) errors.push(`Linked in the post but not in the research file: ${url}`);

const reviewed = new Set(
  [...log.matchAll(/^- (\d{4}-\d{2}-\d{2}) ([a-z0-9-]+): .+/gm)]
    .filter(([, date, s]) => date === today && s !== slug && fs.existsSync(`content/blog/${s}.md`))
    .map(([, , s]) => s),
);
if (reviewed.size < 2) errors.push(`${reviewed.size} old posts reviewed today in REVIEW-LOG.md, needs 2`);

if (errors.length) {
  console.error(`NOT READY, do not merge:\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Ready: ${searches.length} searches, ${sources.length} sources, ${reviewed.size} old posts reviewed.`);
