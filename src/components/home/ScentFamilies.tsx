import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { perfumes } from "@/data/perfumes";
import { categoryLabel, getCategory, shopCategories, type ShopCategory } from "@/lib/perfume-images";
import RiseTitle from "@/components/motion/RiseTitle";
import Tilt from "@/components/motion/Tilt";
import { cn } from "@/lib/utils";
import citrus from "@/assets/editorial/citrus-dark.webp";
import citrusLight from "@/assets/editorial/citrus-light.webp";
import rose from "@/assets/editorial/red-rose.webp";
import roseCap from "@/assets/editorial/rose-gold-cap.webp";
import marble from "@/assets/editorial/marble-flatlay.webp";
import shelf from "@/assets/editorial/bookshelf.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";
import watch from "@/assets/editorial/hand-gold-watch.webp";

const pair: Record<ShopCategory, [string, string]> = {
  luxury: [watch, marble], musky: [flatlay, shelf], fresh: [citrus, citrusLight], sweet: [rose, roseCap],
};

/**
 * Desktop: point at a word and both photos are wiped over by the matching pair.
 * Phone: four tall photos that stack on top of each other as you scroll.
 */
const ScentFamilies = () => {
  const counts = useMemo(() => {
    const c: Partial<Record<ShopCategory, { men: number; women: number }>> = {};
    perfumes.forEach((p) => { (c[getCategory(p)] ??= { men: 0, women: 0 })[p.gender] += 1; });
    return c;
  }, []);
  const families = shopCategories.filter((f) => counts[f]);
  const [[active, last], setShown] = useState<[ShopCategory, ShopCategory]>(["luxury", "luxury"]);
  const show = (f: ShopCategory) => setShown(([a, l]) => (a === f ? [a, l] : [f, a]));
  const n = counts[active] ?? { men: 0, women: 0 };
  const link = (f: ShopCategory) => `/catalog/${counts[f]!.women > counts[f]!.men ? "women" : "men"}?category=${f}`;

  const Frame = ({ side }: { side: 0 | 1 }) => (
    <Tilt className="border border-border p-3">
      <div className="relative aspect-[3/4] overflow-hidden">
        {families.map((f) => (
          <img key={f} src={pair[f][side]} alt="" loading="lazy" decoding="async"
            className={cn("absolute inset-0 h-full w-full object-cover", f === active ? "sf-in z-[2]" : f === last ? "z-[1]" : "invisible")}
            style={{ "--from": side ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)" } as React.CSSProperties} />
        ))}
      </div>
    </Tilt>
  );

  return (
    <section className="bg-background px-5 pb-24 md:px-10 md:pb-40" aria-labelledby="families-title">
      <RiseTitle id="families-title" className="mb-8 text-center md:mb-14" parts={[{ text: "Shop by" }, { text: "scent type", em: true }]} />

      <ul className="md:hidden">
        {families.map((f, i) => (
          <li key={f} className="sticky mb-3" style={{ top: `${72 + i * 12}px` }}>
            <Link to={link(f)} className="relative block h-[54svh] min-h-[340px] overflow-hidden border-t border-foreground/20 bg-card active:brightness-90">
              <img src={pair[f][0]} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <span>
                  <span className="block font-display text-5xl leading-none text-foreground">{categoryLabel[f]}</span>
                  <span className="mt-2 block text-sm text-foreground/80">{counts[f]!.men} for him, {counts[f]!.women} for her</span>
                </span>
                <ArrowRight aria-hidden size={22} strokeWidth={1.5} className="text-gold-light" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mx-auto hidden max-w-[1400px] grid-cols-[1fr_1.25fr_1fr] items-center gap-3 md:grid">
        {Frame({ side: 0 })}
        <div className="text-center">
          <ul>
            {families.map((f) => (
              <li key={f}>
                <Link to={link(f)} onMouseEnter={() => show(f)} onFocus={() => show(f)}
                  className={cn("inline-block px-4 py-1 font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[1.08] transition-[color,transform] duration-300", active === f ? "scale-[1.06] italic text-gold-light" : "text-foreground/45")}
                  style={{ transitionTimingFunction: "var(--ease-out)" }}>
                  {categoryLabel[f]}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground" aria-live="polite">{n.men} for him, {n.women} for her</p>
        </div>
        {Frame({ side: 1 })}
      </div>
    </section>
  );
};
export default ScentFamilies;
