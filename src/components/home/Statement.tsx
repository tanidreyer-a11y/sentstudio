import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import necklace from "@/assets/editorial/gold-necklace.webp";
import dropper from "@/assets/editorial/dropper.webp";

const lineA = "A good scent is not something you save for Saturday.";
const lineB = "It is the oil you put on before work, and the compliment you get at six.";

/** Words come up from dim to full as the reader scrolls through them: reading pace, set by the reader. */
const Statement = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".st-word",
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 55%", scrub: true },
        },
      );
      gsap.fromTo(".st-pill", { scale: 0.6, opacity: 0 }, {
        scale: 1, opacity: 1, ease: "expo.out", stagger: 0.2,
        scrollTrigger: { trigger: el, start: "top 65%", end: "center 55%", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const words = (text: string) =>
    text.split(" ").map((w, i) => (
      <span key={i} className="st-word inline-block pr-[0.25em]">
        {w}
      </span>
    ));

  const pill = (src: string, alt: string) => (
    <span className="st-pill mx-1 inline-block h-[0.78em] w-[1.7em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline">
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    </span>
  );

  return (
    <section ref={root} className="bg-background px-5 py-28 md:px-10 md:py-44">
      <p className="mx-auto max-w-[1180px] text-center font-display text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.08] tracking-[-0.02em] text-foreground">
        {words(lineA)}
        {pill(necklace, "A woman wearing a gold chain, holding a Scent Studio bottle")}
        <span className="type-accent gold-text">{words(lineB)}</span>
        {pill(dropper, "Golden perfume oil falling from a dropper into a bottle")}
      </p>
    </section>
  );
};

export default Statement;
