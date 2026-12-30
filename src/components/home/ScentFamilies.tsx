import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { perfumes } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { categoryLabel, getCategory, shopCategories, type ShopCategory } from "@/lib/perfume-images";
import { ScrollTrigger, useMotion } from "@/lib/motion";
import RiseTitle from "@/components/motion/RiseTitle";
import { cn } from "@/lib/utils";
import watch from "@/assets/editorial/hand-gold-watch.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
// Backgrounds: replace these four files with the Google Flow photos (docs/FLOW-SHOTLIST.md); nothing else changes
import luxuryBg from "@/assets/scents/luxury.webp";
import muskyBg from "@/assets/scents/musky.webp";
import freshBg from "@/assets/scents/fresh.webp";
import sweetBg from "@/assets/scents/sweet.webp";

const look: Record<ShopCategory, { bg: string; img: string }> = {
  luxury: { bg: luxuryBg, img: watch }, musky: { bg: muskyBg, img: flatlay }, fresh: { bg: freshBg, img: citrus }, sweet: { bg: sweetBg, img: rose },
};
const order: ShopCategory[] = ["luxury", "musky", "sweet", "fresh"];

/** Scroll walks through the four scent types; each brings its own colour, photo and real most-used notes. */
const ScentFamilies = () => {
  const root = useRef<HTMLElement>(null);
  const facts = useMemo(() => {
    const f = {} as Record<ShopCategory, { men: number; women: number; notes: string }>;
    order.forEach((c) => {
      const list = perfumes.filter((p) => getCategory(p) === c);
      const count: Record<string, number> = {};
      list.forEach((p) => { const x = getProfile(p.id)?.notes; if (x) [...x.top, ...x.middle, ...x.base].forEach((note) => { count[note] = (count[note] ?? 0) + 1; }); });
      const men = list.filter((p) => p.gender === "men").length;
      f[c] = { men, women: list.length - men, notes: Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k]) => k.toLowerCase()).join(", ") };
    });
    return f;
  }, []);
  const families = order.filter((c) => shopCategories.includes(c) && facts[c].men + facts[c].women > 0);
  const [[active, last], setShown] = useState<[ShopCategory, ShopCategory]>(["luxury", "luxury"]);
  const show = (c: ShopCategory) => setShown(([a, l]) => (a === c ? [a, l] : [c, a]));
  const link = (c: ShopCategory) => `/catalog/${facts[c].women > facts[c].men ? "women" : "men"}?category=${c}`;

  useMotion(root, (el) => {
    let at = 0;
    ScrollTrigger.create({
      trigger: el, start: "top top", end: "bottom bottom",
      onUpdate: (s) => { const i = Math.min(families.length - 1, Math.floor(s.progress * families.length)); if (i !== at) { at = i; show(families[i]); } },
    });
  });

  const layer = (c: ShopCategory) => (c === active ? "sf-in z-[2]" : c === last ? "z-[1]" : "invisible");
  return (
    <section ref={root} className="relative h-[300svh] bg-noir motion-reduce:h-auto" aria-labelledby="families-title">
      <div className="sticky top-0 flex h-[100svh] min-h-[560px] flex-col justify-between overflow-hidden px-5 pb-8 pt-20 md:px-10 md:pb-12 md:pt-24">
        <div aria-hidden className="absolute inset-0">
          {families.map((c) => <img key={c} src={look[c].bg} alt="" loading="lazy" decoding="async" className={cn("absolute inset-0 h-full w-full object-cover", layer(c))} style={{ "--from": "inset(100% 0 0 0)" } as React.CSSProperties} />)}
          <div className="absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgb(8_8_10/0.82),rgb(8_8_10/0.25)_65%,rgb(8_8_10/0.5))]" />
        </div>
        <div className="relative z-10">
          <RiseTitle id="families-title" parts={[{ text: "Shop by" }, { text: "scent type", em: true }]} />
          <p key={active} className="pop-in mt-4 max-w-[34ch] leading-relaxed text-foreground md:text-lg" aria-live="polite">
            Mostly {facts[active].notes}. {facts[active].men} for him, {facts[active].women} for her.
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-[34%_1fr] items-end gap-5 md:grid-cols-[minmax(0,24vw)_1fr] md:gap-[8vw]">
          <div aria-hidden className="relative aspect-[3/4] max-h-[46svh] overflow-hidden">
            {families.map((c) => <img key={c} src={look[c].img} alt="" loading="lazy" decoding="async" className={cn("absolute inset-0 h-full w-full object-cover", layer(c))} style={{ "--from": "inset(0 0 100% 0)" } as React.CSSProperties} />)}
          </div>
          <ul>
            {families.map((c) => (
              <li key={c} className="border-b border-white/25 last:border-0">
                <Link to={link(c)} onMouseEnter={() => show(c)} onFocus={() => show(c)} className={cn("block py-1.5 font-display text-[clamp(2.7rem,min(6.4vw,11svh),6rem)] leading-[1.05] transition-[color,transform] duration-500", c === active ? "translate-x-2 text-white md:translate-x-5" : "text-white/45")} style={{ transitionTimingFunction: "var(--ease-out)" }}>{categoryLabel[c]}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
export default ScentFamilies;
