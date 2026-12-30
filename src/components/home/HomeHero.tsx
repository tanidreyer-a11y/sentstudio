import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion, useMotion } from "@/lib/motion";
import { getBottle } from "@/lib/perfume-images";
import Dust from "@/components/motion/Dust";
import RingBadge from "@/components/motion/RingBadge";

let loaderPlayed = false;

/** Curtain, then the wordmark letter by letter behind a tilted bottle that floats in front of it. */
const HomeHero = () => {
  const root = useRef<HTMLElement>(null);
  const [loading, setLoading] = useState(() => !loaderPlayed && !prefersReducedMotion());

  useMotion(root, (el) => {
    const wait = loading ? 1.1 : 0.1;
    loaderPlayed = true;
    gsap.from(".hero-letter", { yPercent: 14, opacity: 0, filter: "blur(10px)", duration: 0.9, ease: "power3.out", stagger: 0.045, delay: wait, clearProps: "all" });
    gsap.from(".hero-copy", { opacity: 0, y: 14, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: wait + 0.5, clearProps: "all" });
    gsap.to(".hero-stage", { yPercent: 9, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true } });
  });

  const word = (text: string) =>
    text.split("").map((ch, i) => <span key={i} className="hero-letter gold-foil inline-block">{ch}</span>);

  return (
    <section ref={root} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-background" aria-labelledby="hero-title">
      {loading && (
        <div aria-hidden className="loader fixed inset-0 z-[70] grid place-items-center bg-noir" onAnimationEnd={(e) => e.target === e.currentTarget && setLoading(false)}>
          <div className="text-center">
            <p className="font-display text-6xl text-gold-light md:text-7xl">Scent Studio</p>
            <div className="mx-auto mt-6 h-px w-40 bg-border"><div className="loader-line h-full bg-primary" /></div>
          </div>
        </div>
      )}

      <h1 id="hero-title" className="sr-only">Scent Studio: designer-inspired perfume oils from R120</h1>
      <div aria-hidden className="key-light absolute inset-0" />

      <div aria-hidden className="absolute inset-x-0 top-[13svh] flex select-none flex-col items-center font-display leading-[0.8] tracking-[-0.03em] md:top-[17svh] md:flex-row md:justify-center md:gap-[13vw]">
        <p className="whitespace-nowrap text-[39vw] md:text-[15.4vw]">{word("SCENT")}</p>
        <p className="whitespace-nowrap text-[33.5vw] md:text-[15.4vw]">{word("STUDIO")}</p>
      </div>

      <Dust />
      <div className="hero-stage absolute inset-x-0 md:-left-[11vw] top-[27svh] flex justify-center md:top-[11svh]">
        <div className="bottle-float">
          <img
            src={getBottle("men", "100ml")}
            alt="Scent Studio 100ml perfume oil with a black knurled cap"
            width={472}
            height={1100}
            {...{ fetchpriority: "high" }}
            className="bottle-shadow h-[43svh] w-auto rotate-[13deg] md:h-[66svh]"
          />
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 mx-auto grid max-w-[1500px] items-end gap-6 px-5 pb-8 md:grid-cols-[1fr_auto_1fr] md:px-10 md:pb-10">
        <p className="hero-copy hidden font-display text-3xl leading-[1.05] text-foreground md:block">A scent<br />that stays.</p>
        <div className="hero-copy text-center">
          <p className="mx-auto mb-5 max-w-[24rem] text-[0.95rem] leading-relaxed text-foreground/85">
            Perfume oils inspired by the scents you already love. From R120.
          </p>
          <a href="#shop-collection" onClick={(e) => { e.preventDefault(); document.getElementById("shop-collection")?.scrollIntoView({ behavior: "smooth" }); }} className="btn-gold">
            Shop the collection <ArrowRight size={16} aria-hidden />
          </a>
        </div>
        <div className="hero-copy hidden justify-self-end md:block">
          <RingBadge id="ring-hero" to="/find-my-scent" label="Find my scent" text="Find my scent • Find my scent • " />
        </div>
      </div>
    </section>
  );
};
export default HomeHero;
