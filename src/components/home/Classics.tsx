import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getPerfumeById, type Perfume } from "@/data/perfumes";
import PerfumeCard from "@/components/PerfumeCard";

const ids = ["aventus", "lady-million", "sauvage", "good-girl", "bleu-de-chanel", "black-opium", "one-million", "light-blue-femme", "invictus", "la-vie-est-belle"];

/** Centre-focus row: the middle card sits forward, its neighbours step back and dim. */
const Classics = () => {
  const items = ids.map((id) => getPerfumeById(id)).filter(Boolean) as Perfume[];
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: "center", skipSnaps: false });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect);
    return () => {
      embla.off("select", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section className="overflow-hidden bg-background py-28 md:py-40" aria-labelledby="classics-title">
      <div className="mx-auto mb-12 flex max-w-[1500px] items-end justify-between gap-6 px-5 md:mb-16 md:px-10">
        <h2 id="classics-title" className="type-title max-w-xl text-foreground">
          Start with a <span className="type-accent gold-text">classic</span>
        </h2>
        <div className="flex gap-2">
          <button onClick={() => embla?.scrollPrev()} className="grid h-12 w-12 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary active:scale-[0.96]" aria-label="Previous fragrance">
            <ArrowLeft size={18} strokeWidth={1.5} />
          </button>
          <button onClick={() => embla?.scrollNext()} className="grid h-12 w-12 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary active:scale-[0.96]" aria-label="Next fragrance">
            <ArrowRight size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div ref={viewport} className="overflow-visible">
        <div className="flex touch-pan-y">
          {items.map((p, i) => {
            const active = i === selected;
            return (
              <div key={p.id} className="min-w-0 shrink-0 grow-0 basis-[72%] px-2 sm:basis-[44%] md:basis-[30%] lg:basis-[22%] md:px-3">
                <div
                  className="transition-[transform,opacity] duration-500"
                  style={{ transform: active ? "scale(1)" : "scale(0.88)", opacity: active ? 1 : 0.45, transitionTimingFunction: "var(--ease-out)" }}
                >
                  <PerfumeCard perfume={p} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-14 flex justify-center gap-3 px-5">
        <Link to="/catalog/men" className="btn-ghost">All 83 for him</Link>
        <Link to="/catalog/women" className="btn-ghost">All 64 for her</Link>
      </div>
    </section>
  );
};

export default Classics;
