import { useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import him from "@/assets/editorial/hand-gold-watch.webp";
import her from "@/assets/editorial/gold-necklace.webp";
import exclusive from "@/assets/editorial/dark-driftwood-gold.webp";

const panels = [
  { to: "/catalog/men", title: "For him", line: "83 oils, black cap", img: him, alt: "A man's hand holding a Scent Studio bottle against a dark sleeve" },
  { to: "/catalog/women", title: "For her", line: "64 oils, gold cap", img: her, alt: "A woman holding a Scent Studio bottle beside a gold chain" },
  { to: "/exclusive", title: "Exclusive", line: "Premium oils, from R150", img: exclusive, alt: "A gold-capped Scent Studio bottle set in dark driftwood" },
];

/** Three ways in. Each photo drifts slower than its frame, so the frames feel like windows. */
const Collections = () => {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const [hintOpen, setHintOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".col-img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.from(".col-panel", { y: 80, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: el, start: "top 75%" } });
    }, el);
    return () => ctx.revert();
  }, []);

  const handleClick = (e: React.MouseEvent, path: string) => {
    if (sessionStorage.getItem("findMyScentHintSeen")) return;
    e.preventDefault();
    sessionStorage.setItem("findMyScentHintSeen", "1");
    setPendingPath(path);
    setHintOpen(true);
  };

  return (
    <section ref={root} id="shop-collection" className="bg-background px-5 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto grid max-w-[1500px] gap-4 md:grid-cols-[1.15fr_1fr_0.85fr] md:items-end md:gap-6">
        {panels.map((p, i) => (
          <Link
            key={p.to}
            to={p.to}
            onClick={(e) => handleClick(e, p.to)}
            className="col-panel group relative block overflow-hidden"
          >
            <div className={i === 0 ? "aspect-[4/5]" : i === 1 ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[4/5] md:aspect-[2/3]"}>
              <img src={p.img} alt={p.alt} className="col-img absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover" loading="lazy" />
            </div>
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
              <div>
                <h2 className="font-display text-4xl text-foreground md:text-5xl">{p.title}</h2>
                <p className="mt-1 text-sm text-foreground/75">{p.line}</p>
              </div>
              <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full border border-foreground/40 text-foreground transition-[transform,background-color,border-color] duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground" style={{ transitionTimingFunction: "var(--ease-out)" }}>
                →
              </span>
            </div>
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
