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

const panels = [
  { to: "/catalog/men", title: "For him", line: "83 oils inspired by the scents he already loves", img: him, pos: "50% 47%", alt: "A hand with a gold watch holding a Scent Studio bottle against black" },
  { to: "/catalog/women", title: "For her", line: "64 oils, from soft florals to deep vanilla", img: her, pos: "50% 47%", alt: "A woman resting her arms behind a gold-capped Scent Studio bottle" },
  { to: "/exclusive", title: "Exclusive", line: "Our premium oils", img: exclusive, pos: "50% 38%", alt: "A Scent Studio bottle lying on black stone" },
  { to: "/craft-your-own", title: "Make your own", line: "Blend up to three oils into one bottle", img: craft, pos: "50% 47%", alt: "Perfume oil falling from a dropper into an open bottle" },
];

/** Full-width photos on white. Each one holds, sinks back a little, and the next slides over it. */
const Collections = () => {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [hintOpen, setHintOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useMotion(root, () => {
    const cards = gsap.utils.toArray<HTMLElement>(".col-panel");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      gsap.fromTo(card.querySelector(".col-photo"), { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: card.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      if (next) gsap.to(card, { scale: 0.93, ease: "none", scrollTrigger: { trigger: next.parentElement, start: "top bottom", end: "top 12%", scrub: true } });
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
    <section ref={root} id="shop-collection" className="on-light sec scroll-mt-16" aria-labelledby="collections-title">
      <RiseTitle id="collections-title" className="mb-10 text-center md:mb-14" parts={[{ text: "The" }, { text: "collections", em: true }]} />
      <div className="mx-auto max-w-[1500px]">
        {panels.map((p) => (
          <div key={p.to} className="sticky top-[72px] mb-4 last:mb-0 md:top-[76px] md:mb-6">
            <Link to={p.to} onClick={(e) => handleClick(e, p.to)} className="col-panel group relative grid h-[66svh] min-h-[400px] origin-top place-items-center overflow-hidden bg-noir text-center md:h-[calc(100svh-100px)] md:min-h-[460px]">
              <span className="col-photo absolute -inset-y-[8%] inset-x-0 block"><img src={p.img} alt={p.alt} style={{ objectPosition: p.pos }} className="col-img h-full w-full object-cover" loading="lazy" decoding="async" /></span>
              <span aria-hidden className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/20" />
              <span className="relative px-6 text-white">
                <span className="block font-display text-[clamp(3.6rem,9.5vw,9rem)] leading-[0.95] tracking-[-0.02em] [text-shadow:0_2px_30px_rgb(0_0_0/0.35)]">{p.title}</span>
                <span className="mt-3 block text-base text-white/95 md:text-lg">{p.line}</span>
              </span>
              <span aria-hidden className="col-go absolute bottom-5 left-5 grid h-12 w-12 place-items-center rounded-full border border-white/70 text-white md:bottom-8 md:left-8"><ArrowRight size={18} strokeWidth={1.5} /></span>
            </Link>
          </div>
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
