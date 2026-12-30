import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { getPerfumeById, type Perfume } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { useCart } from "@/contexts/CartContext";
import { categoryLabel, getCategory } from "@/lib/perfume-images";
import RiseTitle from "@/components/motion/RiseTitle";
import { cn } from "@/lib/utils";

import shelf from "@/assets/editorial/bookshelf.webp";
import roseCap from "@/assets/editorial/rose-gold-cap.webp";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
import desk from "@/assets/editorial/desk.webp";
import pear from "@/assets/editorial/pear-coffee.webp";
import car from "@/assets/editorial/car-bonnet.webp";

const photo: Record<string, string> = {
  aventus: shelf, "lady-million": roseCap, sauvage: citrus, "good-girl": rose, "bleu-de-chanel": desk, "black-opium": pear, "one-million": car,
};
const ids = Object.keys(photo);

const LovedCard = ({ perfume, active, side }: { perfume: Perfume; active: boolean; side: number }) => {
  const { addToCart } = useCart();
  const size = perfume.prices["50ml"] != null ? "50ml" : "30ml";
  const price = perfume.prices[size] ?? 0;
  const add = () => {
    addToCart({ perfumeId: perfume.id, name: perfume.name, size, price, gender: perfume.gender });
    toast.success(`${perfume.name} ${size} added to your cart`);
  };
  return (
    <article className={cn("group relative border p-3 transition-[transform,opacity,border-color] duration-500 md:p-4", active ? "border-foreground/25" : "border-border opacity-45")} style={{ transitionTimingFunction: "var(--ease-out)", transform: active ? "perspective(1100px)" : `perspective(1100px) rotateY(${side * -20}deg) scale(0.92)` }}>
      <Link to={`/perfume/${perfume.id}`} className="block">
        <div className="mb-3 flex justify-between text-xs text-muted-foreground">
          <span>{perfume.gender === "men" ? "For him" : "For her"}</span>
          <span>{categoryLabel[getCategory(perfume)]}</span>
        </div>
        <div className="relative aspect-[4/4.6] md:aspect-auto md:h-[clamp(240px,44svh,460px)] overflow-hidden">
          <img src={photo[perfume.id]} alt={`Scent Studio oil inspired by ${perfume.name}`} loading="lazy" decoding="async" draggable={false} className="col-img h-full w-full object-cover" />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="truncate font-display text-2xl text-foreground"><span className="block font-sans text-xs text-muted-foreground">Inspired by</span>{perfume.name}</h3>
          <span className="shrink-0 text-sm text-gold-light">{size} R{price}</span>
        </div>
        <p className="mt-1 line-clamp-2 min-h-[2.8em] text-sm leading-[1.4] text-muted-foreground">{getProfile(perfume.id)?.description.split(/[:.]/)[0]}.</p>
      </Link>
      <button
        onClick={add}
        tabIndex={active ? 0 : -1}
        className={cn("mt-3 flex min-h-11 w-full items-center justify-center gap-2 border border-primary/50 text-sm text-gold-light transition-[background-color,color,transform] duration-200 hover:bg-primary hover:text-primary-foreground active:scale-[0.98]", !active && "pointer-events-none")}
      >
        <Plus size={16} aria-hidden /> Add to cart
      </button>
    </article>
  );
};

/** Three across: the middle card is lit, its neighbours wait in the dark. */
const Classics = () => {
  const items = ids.map((id) => getPerfumeById(id)).filter(Boolean) as Perfume[];
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false, duration: 26 });
  const [selected, setSelected] = useState(0);
  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => { embla.off("select", onSelect); };
  }, [embla, onSelect]);
  const arrow = "grid h-11 w-11 place-items-center text-foreground/80 transition-[color,transform] duration-200 hover:text-primary active:scale-[0.94]";

  return (
    <section className="overflow-hidden bg-background pb-24 md:pb-40" aria-labelledby="classics-title">
      <RiseTitle id="classics-title" className="mb-10 px-5 text-center md:mb-14" parts={[{ text: "Start with a" }, { text: "classic", em: true }]} />
      <div ref={viewport} className="mx-auto max-w-[1500px]">
        <div className="flex touch-pan-y">
          {items.map((p, i) => (
            <div key={p.id} className="min-w-0 shrink-0 grow-0 basis-[78%] px-1.5 sm:basis-[46%] md:px-4 lg:basis-[27%]">
              <LovedCard perfume={p} active={i === selected} side={Math.sign(((i - selected + items.length + 3) % items.length) - 3)} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center justify-center">
        <button onClick={() => embla?.scrollPrev()} className={arrow} aria-label="Previous fragrance"><ArrowLeft size={18} strokeWidth={1.5} /></button>
        {items.map((p, i) => (
          <button key={p.id} onClick={() => embla?.scrollTo(i)} aria-label={`Show ${p.name}`} aria-current={i === selected} className="grid h-11 w-6 place-items-center">
            <span className={cn("h-2 w-2 rounded-full border border-foreground/60 transition-colors duration-200", i === selected && "border-primary bg-primary")} />
          </button>
        ))}
        <button onClick={() => embla?.scrollNext()} className={arrow} aria-label="Next fragrance"><ArrowRight size={18} strokeWidth={1.5} /></button>
      </div>
    </section>
  );
};
export default Classics;
