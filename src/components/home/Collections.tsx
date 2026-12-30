import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, useMotion } from "@/lib/motion";
import RiseTitle from "@/components/motion/RiseTitle";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import him from "@/assets/editorial/hand-gold-watch.webp";
import her from "@/assets/editorial/woman-portrait.webp";
import exclusive from "@/assets/editorial/black-flatlay.webp";
import craft from "@/assets/editorial/dropper.webp";

/** Tall, two stacked, tall: the reference's three columns. */
const panels = [
  { to: "/catalog/men", title: "For him", line: "83 oils", img: him, area: "him", order: 1, alt: "A hand with a gold watch holding a Scent Studio bottle against black" },
  { to: "/#signature", title: "Craft your own", line: "Blend up to three", img: craft, area: "craft", order: 0, alt: "Perfume oil falling from a dropper into an open bottle" },
  { to: "/exclusive", title: "Exclusive", line: "Premium oils", img: exclusive, area: "excl", order: 2, alt: "A Scent Studio bottle lying on black stone" },
  { to: "/catalog/women", title: "For her", line: "64 oils", img: her, area: "her", order: 1, alt: "A woman resting her arms behind a gold-capped Scent Studio bottle" },
];

const Collections = () => {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [hintOpen, setHintOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useMotion(root, () => {
    const tl = gsap.timeline({ defaults: { duration: 1.1, ease: "expo.out" }, scrollTrigger: { trigger: ".col-grid", start: "top 78%", once: true } });
    gsap.utils.toArray<HTMLElement>(".col-panel").forEach((p) => {
      const at = Number(p.dataset.order) * 0.12;
      tl.fromTo(p, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" }, at)
        .from(p.querySelector("img"), { scale: 1.18, clearProps: "transform" }, at);
    });
  });

  const handleClick = (e: React.MouseEvent, path: string) => {
    if (!path.startsWith("/catalog") || sessionStorage.getItem("findMyScentHintSeen")) return;
    e.preventDefault();
    sessionStorage.setItem("findMyScentHintSeen", "1");
    setPendingPath(path);
    setHintOpen(true);
  };

  return (
    <section ref={root} id="shop-collection" className="scroll-mt-16 bg-background px-5 pb-28 md:px-10 md:pb-40" aria-labelledby="collections-title">
      <RiseTitle id="collections-title" className="mb-10 text-center md:mb-14" parts={[{ text: "The" }, { text: "collections", em: true }]} />
      <div className="col-grid mx-auto grid max-w-[1500px] grid-cols-2 gap-3 [grid-template-areas:'him_her'_'craft_craft'_'excl_excl'] md:h-[min(88svh,860px)] md:grid-cols-3 md:grid-rows-[1fr_1fr] md:gap-5 md:[grid-template-areas:'him_craft_her'_'him_excl_her']">
        {panels.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            data-order={p.order}
            onClick={(e) => handleClick(e, p.to)}
            style={{ gridArea: p.area }}
            className={`col-panel group relative block overflow-hidden bg-card md:aspect-auto ${p.area === "him" || p.area === "her" ? "aspect-[3/5]" : "aspect-[8/5]"}`}
          >
            <img src={p.img} alt={p.alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 md:p-6">
              <span>
                <span className="block font-display text-[1.9rem] leading-none text-foreground md:text-[2.6rem]">{p.title}</span>
                <span className="mt-1.5 block text-sm text-foreground/80">{p.line}</span>
              </span>
              <ArrowRight aria-hidden size={20} strokeWidth={1.5} className="mb-1 shrink-0 text-gold-light transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>

      <Dialog open={hintOpen} onOpenChange={setHintOpen}>
        <DialogContent className="border-border bg-card sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-display text-3xl font-normal">Not sure which scent suits you?</DialogTitle>
            <DialogDescription className="text-center text-sm leading-relaxed">
              Answer a few quick questions in Find My Scent and get matched in under a minute. The helper is always in the bottom-right corner.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row-reverse">
            <button onClick={() => { setHintOpen(false); navigate("/find-my-scent"); }} className="btn-gold flex-1">Find my scent</button>
            <button onClick={() => { setHintOpen(false); if (pendingPath) navigate(pendingPath); }} className="btn-ghost flex-1">Keep browsing</button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Collections;
