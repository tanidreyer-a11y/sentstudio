import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { getPerfumeById, type Perfume } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { useCart } from "@/contexts/CartContext";
import { familyLabel, getScene, getScentFamily } from "@/lib/perfume-images";
import ProductVisual from "@/components/ProductVisual";
import RiseTitle from "@/components/motion/RiseTitle";
import { cn } from "@/lib/utils";

const ids = ["aventus", "lady-million", "sauvage", "good-girl", "bleu-de-chanel", "black-opium", "one-million"];

const LovedCard = ({ perfume, active }: { perfume: Perfume; active: boolean }) => {
  const { addToCart } = useCart();
  const size = perfume.prices["50ml"] != null ? "50ml" : "30ml";
  const price = perfume.prices[size] ?? 0;
  const add = () => {
    addToCart({ perfumeId: perfume.id, name: perfume.name, size, price, gender: perfume.gender });
    toast.success(`${perfume.name} ${size} added to your cart`);
  };
  return (
    <article className={cn("group relative border p-3 transition-[transform,opacity,border-color] duration-500 md:p-4", active ? "border-foreground/25" : "scale-[0.93] border-border opacity-35")} style={{ transitionTimingFunction: "var(--ease-in-out)" }}>
      <Link to={`/perfume/${perfume.id}`} className="block">
        <div className="mb-3 flex justify-between text-xs text-muted-foreground">
          <span>{perfume.gender === "men" ? "For him" : "For her"}</span>
          <span>{familyLabel[getScentFamily(perfume)]}</span>
        </div>
        <div className="relative aspect-[1/1.08] overflow-hidden">
          <ProductVisual perfume={perfume} />
          <img src={getScene(perfume)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100" />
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
    <section className="overflow-hidden bg-background pb-28 md:pb-40" aria-labelledby="classics-title">
      <RiseTitle id="classics-title" className="mb-10 px-5 text-center md:mb-14" parts={[{ text: "Start with a" }, { text: "classic", em: true }]} />
      <div ref={viewport} className="mx-auto max-w-[1500px]">
        <div className="flex touch-pan-y">
          {items.map((p, i) => (
            <div key={p.id} className="min-w-0 shrink-0 grow-0 basis-[78%] px-1.5 sm:basis-[46%] md:px-4 lg:basis-[31%]">
              <LovedCard perfume={p} active={i === selected} />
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
