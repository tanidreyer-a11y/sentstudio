import { useRef } from "react";
import { gsap, useMotion } from "@/lib/motion";
import paper from "@/assets/editorial/amber-paper.webp";

const reasons = [
  { title: "It stays", text: "Oil sinks into your skin instead of evaporating into the air. 10 to 12 hours of intensity, with no midday fade." },
  { title: "It is kind to skin", text: "No harsh alcohol, no sting, no dryness, just clean fragrance oil." },
  { title: "It is priced for every day", text: "Designer-inspired scents from R120, so no need to save them for special occasions." },
  { title: "You already know the scent", text: "Inspired by the world's most iconic fragrance houses." },
];

/** A gold line runs down the reasons as you read; each one lights when the line reaches it. */
const WhyScentStudio = () => {
  const root = useRef<HTMLElement>(null);
  useMotion(root, () => {
    gsap.fromTo(".wy-line", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".wy-list", start: "top 62%", end: "bottom 62%", scrub: true } });
    gsap.utils.toArray<HTMLElement>(".wy-item").forEach((item) => {
      gsap.fromTo(item, { opacity: 0.28 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: item, start: "top 72%", end: "top 54%", scrub: true } });
    });
  });
  return (
    <section ref={root} className="bg-background px-5 py-24 md:px-10 md:py-40" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-24">
        <div className="md:sticky md:top-24 md:self-start">
          <h2 id="why-title" className="type-title text-foreground">Why oil, <span className="gold-text italic">and why it lasts</span></h2>
          <img src={paper} alt="An amber Scent Studio oil with a gold cap on black and white paper" loading="lazy" decoding="async" className="mt-8 aspect-[4/3] w-full object-cover object-[50%_62%] md:aspect-[5/5.4]" />
        </div>
        <ul className="wy-list relative space-y-12 pl-7 md:space-y-[14svh] md:py-[12svh] md:pl-14">
          <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-border" />
          <span aria-hidden className="wy-line absolute inset-y-0 left-0 w-px origin-top bg-primary" />
          {reasons.map((r) => (
            <li key={r.title} className="wy-item">
              <h3 className="font-display text-[2rem] leading-[1.05] text-foreground md:text-[3.2rem]">{r.title}</h3>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-foreground/75">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default WhyScentStudio;
