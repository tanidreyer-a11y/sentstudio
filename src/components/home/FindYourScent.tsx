import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import cap from "@/assets/editorial/rose-gold-cap.webp";

/** The cap fills the screen as you scroll in, then the question lands on it. */
const FindYourScent = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "+=100%", scrub: 0.7, pin: true, anticipatePin: 1 } });
      tl.fromTo(".fs-frame", { clipPath: "inset(18% 30% 18% 30% round 999px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .fromTo(".fs-img", { scale: 1.25 }, { scale: 1, ease: "none" }, 0)
        .fromTo(".fs-copy > *", { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, ease: "none" }, 0.45);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-background" aria-labelledby="fs-title">
      <div className="fs-frame absolute inset-0 overflow-hidden">
        <img src={cap} alt="" aria-hidden className="fs-img h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-black/55" />
      </div>
      <div className="fs-copy relative z-[1] mx-auto flex h-full max-w-3xl flex-col items-center justify-center px-5 text-center">
        <h2 id="fs-title" className="type-display text-foreground">
          Not sure yet? <span className="type-accent gold-text">Let us match you.</span>
        </h2>
        <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-foreground/85">
          Tell the stylist what you like to wear and where you're going. You'll have three matches in under a minute.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/find-my-scent" className="btn-gold">Find my scent</Link>
          <Link to="/quiz" className="btn-ghost">Take the quick quiz</Link>
        </div>
      </div>
    </section>
  );
};

export default FindYourScent;
