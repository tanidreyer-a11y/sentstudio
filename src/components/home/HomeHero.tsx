import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { getBottle } from "@/lib/perfume-images";

/**
 * The wordmark carries the page: SCENT over STUDIO in gold Bodoni, the real men's bottle standing
 * in front. Scrolling pulls the two words apart and brings the women's bottle up beside his.
 */
const HomeHero = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      // Arrival: letters rise out of their own line, the bottle settles out of a soft blur
      if (!reduce) {
        gsap.from(".hero-letter", { yPercent: 105, duration: 1.15, ease: "expo.out", stagger: 0.04, delay: 0.1 });
        gsap.from(".hero-bottle-him", { y: 60, opacity: 0, filter: "blur(10px)", duration: 1.4, ease: "expo.out", delay: 0.35 });
        gsap.from(".hero-copy", { y: 18, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.8 });
      }
      if (reduce) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "+=120%", scrub: 0.8, pin: true, anticipatePin: 1 },
        });
        tl.to(".hero-word-top", { xPercent: -14, yPercent: -10, opacity: 0.18, ease: "none" }, 0)
          .to(".hero-word-bottom", { xPercent: 14, yPercent: 10, opacity: 0.18, ease: "none" }, 0)
          .to(".hero-bottle-him", { xPercent: -34, scale: 0.86, rotate: -4, ease: "none" }, 0)
          .fromTo(".hero-bottle-her", { yPercent: 70, xPercent: 34, opacity: 0, rotate: 6 }, { yPercent: 0, opacity: 1, rotate: 3, ease: "none" }, 0.05)
          .to(".hero-copy", { opacity: 0, y: -20, ease: "none" }, 0)
          .fromTo(".hero-duo-line", { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: "none" }, 0.45);
      });
      mm.add("(max-width: 767px)", () => {
        gsap.to(".hero-word-top", { xPercent: -8, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-word-bottom", { xPercent: 8, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-bottle-him", { yPercent: 12, scale: 0.94, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const word = (text: string) =>
    text.split("").map((ch, i) => (
      <span key={i} className="inline-block overflow-hidden align-bottom">
        <span className="hero-letter gold-foil inline-block">{ch}</span>
      </span>
    ));

  return (
    <section ref={root} className="grain relative h-[100svh] min-h-[620px] overflow-hidden bg-background" aria-labelledby="hero-title">
      {/* key light behind the bottle */}
      <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(42% 48% at 50% 46%, hsl(36 42% 26% / 0.55), transparent 72%)" }} />

      <h1 id="hero-title" className="sr-only">Scent Studio: designer-inspired perfume oils from R120</h1>
      <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center select-none">
        <p className="hero-word-top type-mega -mb-[0.02em]">{word("Scent")}</p>
        <p className="hero-word-bottom type-mega">{word("Studio")}</p>
      </div>

      <div className="absolute inset-0 flex items-end justify-center pb-[13svh] md:items-center md:pb-0">
        <img
          src={getBottle("men", "100ml")}
          alt="Scent Studio 100ml oil with the black knurled cap"
          width={493}
          height={1150}
          fetchPriority="high"
          className="hero-bottle-him bottle-shadow relative z-[2] h-[52svh] w-auto md:h-[64svh]"
        />
        <img
          src={getBottle("women", "100ml")}
          alt="Scent Studio 100ml oil with the gold knurled cap"
          width={496}
          height={1163}
          loading="lazy"
          className="hero-bottle-her bottle-shadow absolute z-[1] hidden h-[60svh] w-auto opacity-0 md:block"
        />
      </div>

      <div className="hero-duo-line pointer-events-none absolute inset-x-0 bottom-[10svh] z-[3] hidden text-center opacity-0 md:block">
        <p className="font-display text-4xl text-foreground">
          One for him, one for her, <span className="type-accent gold-text">147 to choose from.</span>
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[3] mx-auto flex max-w-[1500px] flex-col gap-5 px-5 pb-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-10">
        <p className="hero-copy max-w-[19rem] text-[0.95rem] leading-relaxed text-foreground/80">
          Perfume oils inspired by the scents you already love. From R120.
        </p>
        <div className="hero-copy flex flex-wrap gap-3">
          <Link to="/catalog/men" className="btn-gold">Shop for him</Link>
          <Link to="/catalog/women" className="btn-ghost">Shop for her</Link>
        </div>
        <p className="hero-copy type-label hidden text-muted-foreground md:block">Scroll</p>
      </div>
    </section>
  );
};

export default HomeHero;
