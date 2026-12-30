import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { perfumes } from "@/data/perfumes";
import { familyLabel, getScentFamily, type ScentFamily } from "@/lib/perfume-images";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
import pear from "@/assets/editorial/pear-coffee.webp";
import wood from "@/assets/editorial/driftwood-dark.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";
import ivory from "@/assets/editorial/ivory-driftwood.webp";
import citrusLight from "@/assets/editorial/citrus-light.webp";

const imageFor: Record<ScentFamily, string> = {
  citrus,
  floral: rose,
  gourmand: pear,
  woody: wood,
  spiced: flatlay,
  aquatic: ivory,
  fresh: citrusLight,
};

const order: ScentFamily[] = ["woody", "gourmand", "floral", "citrus", "spiced", "fresh", "aquatic"];

/** Shop by what it smells like. Hover or focus a family and its picture takes the frame. */
const ScentFamilies = () => {
  const counts = useMemo(() => {
    const c: Partial<Record<ScentFamily, number>> = {};
    perfumes.forEach((p) => {
      const f = getScentFamily(p);
      c[f] = (c[f] ?? 0) + 1;
    });
    return c;
  }, []);
  const families = order.filter((f) => (counts[f] ?? 0) > 0);
  const [active, setActive] = useState<ScentFamily>(families[0]);

  return (
    <section className="bg-background px-5 py-28 md:px-10 md:py-40" aria-labelledby="families-title">
      <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-20">
        <div>
          <h2 id="families-title" className="type-title mb-10 text-foreground">
            Shop by what it <span className="type-accent gold-text">smells like</span>
          </h2>
          <ul className="border-t border-border">
            {families.map((f) => (
              <li key={f} className="border-b border-border">
                <Link
                  to={`/catalog/${f === "floral" || f === "gourmand" ? "women" : "men"}?family=${f}`}
                  onMouseEnter={() => setActive(f)}
                  onFocus={() => setActive(f)}
                  className="group flex items-baseline justify-between gap-6 py-5"
                >
                  <span className={`font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-none transition-colors duration-200 ${active === f ? "text-foreground" : "text-foreground/35"}`}>
                    {familyLabel[f]}
                  </span>
                  <span className="text-sm text-muted-foreground">{counts[f]} oils</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden aspect-[4/5] overflow-hidden md:block">
          {families.map((f) => (
            <img
              key={f}
              src={imageFor[f]}
              alt=""
              aria-hidden
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700"
              style={{ opacity: active === f ? 1 : 0, transform: active === f ? "scale(1)" : "scale(1.06)", transitionTimingFunction: "var(--ease-out)" }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScentFamilies;
