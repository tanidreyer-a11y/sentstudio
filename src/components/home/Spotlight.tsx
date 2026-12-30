import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { getPerfumeById } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { designerName } from "@/data/perfume-houses";
import { getBespokeImage, getBottle } from "@/lib/perfume-images";

/**
 * The Aventus card, as a page moment: the name set huge behind, the bottle in the middle,
 * and the pyramid on the right arriving top, heart, base as you scroll.
 */
const Spotlight = ({ id = "aventus" }: { id?: string }) => {
  const root = useRef<HTMLElement>(null);
  const perfume = getPerfumeById(id);
  const profile = getProfile(id);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "+=140%", scrub: 0.7, pin: true, anticipatePin: 1 } });
        tl.fromTo(".sp-name", { xPercent: 6 }, { xPercent: -6, ease: "none" }, 0)
          .fromTo(".sp-bottle", { rotate: -8, yPercent: 6 }, { rotate: 0, yPercent: 0, ease: "none" }, 0)
          .from(".sp-tier", { opacity: 0, x: 40, stagger: 0.33, ease: "power2.out", duration: 0.25 }, 0.05)
          .from(".sp-cta", { opacity: 0, y: 20, duration: 0.2 }, 0.8);
      });
      mm.add("(max-width: 899px)", () => {
        gsap.from(".sp-tier", { opacity: 0, y: 24, stagger: 0.12, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: ".sp-notes", start: "top 80%" } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  if (!perfume || !profile) return null;
  const photo = getBespokeImage(id);
  const tiers: Array<[string, string[]]> = [
    ["Top", profile.notes.top],
    ["Heart", profile.notes.middle],
    ["Base", profile.notes.base],
  ];

  return (
    <section ref={root} className="grain relative overflow-hidden bg-noir md:h-[100svh] md:min-h-[700px]" aria-labelledby="spotlight-title">
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(40% 50% at 46% 52%, hsl(40 45% 30% / 0.5), transparent 70%)" }} />
      <p aria-hidden className="sp-name pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center font-display text-[24vw] leading-none tracking-[-0.04em] text-foreground/[0.06]">
        {perfume.name}
      </p>

      <div className="relative mx-auto grid h-full max-w-[1500px] items-center gap-10 px-5 py-24 md:grid-cols-[1fr_1.1fr_1fr] md:px-10 md:py-0">
        <div>
          <p className="type-label text-primary">In the spotlight</p>
          <h2 id="spotlight-title" className="type-display mt-4 text-foreground">{perfume.name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">Inspired by {designerName(perfume)}</p>
          <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-foreground/80">{profile.description}</p>
          <div className="sp-cta mt-8 flex flex-wrap items-center gap-4">
            <Link to={`/perfume/${perfume.id}`} className="btn-gold">Shop {perfume.name}</Link>
            <p className="text-sm text-muted-foreground">from <span className="text-primary">R{perfume.prices["30ml"]}</span></p>
          </div>
        </div>

        <div className="relative flex h-[56svh] items-center justify-center md:h-[78svh]">
          {photo ? (
            <img src={photo} alt={`Scent Studio oil inspired by ${perfume.name}`} className="sp-bottle h-full w-full object-cover" loading="lazy" />
          ) : (
            <img src={getBottle("men", "100ml")} alt={`Scent Studio 100ml oil inspired by ${perfume.name}`} className="sp-bottle bottle-shadow h-[88%] w-auto" loading="lazy" />
          )}
        </div>

        <dl className="sp-notes space-y-8 md:border-l md:border-border md:pl-10">
          {tiers.map(([label, notes]) => (
            <div key={label} className="sp-tier">
              <dt className="type-label text-muted-foreground">{label} notes</dt>
              <dd className="mt-2 font-display text-2xl leading-snug text-foreground md:text-[1.75rem]">{notes.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Spotlight;
