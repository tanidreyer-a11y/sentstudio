import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { perfumes } from "@/data/perfumes";
import { categoryLabel, getCategory, shopCategories, type ShopCategory } from "@/lib/perfume-images";
import RiseTitle from "@/components/motion/RiseTitle";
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

/** Two frames and a list between them. Point at a word and both photos change to suit it. */
const ScentFamilies = () => {
  const counts = useMemo(() => {
    const c: Partial<Record<ShopCategory, { men: number; women: number }>> = {};
    perfumes.forEach((p) => {
      const f = getCategory(p);
      (c[f] ??= { men: 0, women: 0 })[p.gender] += 1;
    });
    return c;
  }, []);
  const families = shopCategories.filter((f) => counts[f]);
  const home: ShopCategory = "luxury";
  const [active, setActive] = useState<ShopCategory>(home);
  const n = counts[active] ?? { men: 0, women: 0 };

  const Frame = ({ side }: { side: 0 | 1 }) => (
    <div className="border border-border p-2 md:p-3">
      <div className="relative aspect-[3/4] overflow-hidden">
        {families.map((f) => (
          <img key={f} src={pair[f][side]} alt="" loading="lazy" className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-300", f === active ? "opacity-100" : "opacity-0")} />
        ))}
      </div>
    </div>
  );

  return (
    <section className="bg-background px-5 pb-28 md:px-10 md:pb-40" aria-labelledby="families-title">
      <RiseTitle id="families-title" className="mb-10 text-center md:mb-14" parts={[{ text: "Shop by" }, { text: "scent type", em: true }]} />
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 items-center gap-x-3 gap-y-10 md:grid-cols-[1fr_1.25fr_1fr]">
        {Frame({ side: 0 })}
        <ul className="order-last col-span-2 text-center md:order-none md:col-span-1" onMouseLeave={() => setActive(home)}>
          {families.map((f) => {
            const c = counts[f]!;
            return (
              <li key={f}>
                <Link
                  to={`/catalog/${c.women > c.men ? "women" : "men"}?category=${f}`}
                  onMouseEnter={() => setActive(f)}
                  onFocus={() => setActive(f)}
                  className={cn("inline-block px-4 py-1 font-display text-[clamp(2.4rem,4.2vw,3.9rem)] leading-[1.12] transition-colors duration-200", active === f ? "italic text-gold-light" : "text-foreground/45")}
                >
                  {categoryLabel[f]}
                </Link>
              </li>
            );
          })}
        </ul>
        {Frame({ side: 1 })}
      </div>
      <p className="mt-10 text-center text-sm text-muted-foreground" aria-live="polite">{categoryLabel[active]}: {n.men} for him, {n.women} for her</p>
    </section>
  );
};
export default ScentFamilies;
