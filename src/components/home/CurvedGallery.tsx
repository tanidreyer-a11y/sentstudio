import { useLayoutEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import carBonnet from "@/assets/editorial/car-bonnet.webp";
import necklace from "@/assets/editorial/gold-necklace.webp";
import handWatch from "@/assets/editorial/hand-gold-watch.webp";
import bracelet from "@/assets/editorial/hand-bracelet.webp";
import pearCoffee from "@/assets/editorial/pear-coffee.webp";
import rose from "@/assets/editorial/red-rose.webp";
import ivory from "@/assets/editorial/ivory-driftwood.webp";
import citrus from "@/assets/editorial/citrus-dark.webp";
import marble from "@/assets/editorial/marble-flatlay.webp";
import roseCap from "@/assets/editorial/rose-gold-cap.webp";
import amberStone from "@/assets/editorial/amber-stone.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";

const frames = [
  { src: handWatch, alt: "A man's hand with a gold watch holding a Scent Studio bottle" },
  { src: necklace, alt: "A woman with a gold chain holding a Scent Studio bottle" },
  { src: carBonnet, alt: "An amber Scent Studio oil on the bonnet of a black car" },
  { src: pearCoffee, alt: "Two Scent Studio bottles on marble with a pear and coffee beans" },
  { src: bracelet, alt: "A hand with a gold bracelet holding a gold-capped bottle in warm light" },
  { src: rose, alt: "A Scent Studio bottle beside a red rose in low light" },
  { src: ivory, alt: "A clear Scent Studio oil set into a piece of driftwood" },
  { src: citrus, alt: "A Scent Studio bottle lying with lemon, mint and vanilla pods" },
  { src: roseCap, alt: "Close-up of a rose gold knurled cap beside a rose petal" },
  { src: marble, alt: "A Scent Studio bottle on marble with coffee, jasmine and vanilla" },
  { src: amberStone, alt: "An amber Scent Studio oil on pale stone" },
  { src: flatlay, alt: "A Scent Studio bottle lying on black stone with a glass droplet" },
];

/**
 * Inspired by the jewellery reference: a row of portraits that bends away from the viewer at both ends,
 * as if hung on the inside of a curved wall. Scroll moves the row sideways; every frame's turn and depth
 * come from its distance to the centre of the screen, so the curve stays still while the photos travel.
 */
const CurvedGallery = () => {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const row = track.current;
    if (!el || !row || prefersReducedMotion()) return;
    const cards = Array.from(row.querySelectorAll<HTMLElement>(".cg-card"));
    const setters = cards.map((c) => ({
      rot: gsap.quickSetter(c, "rotationY", "deg"),
      z: gsap.quickSetter(c, "z", "px"),
      y: gsap.quickSetter(c, "y", "px"),
    }));

    // Layout positions (offsetLeft ignores transforms), cached so a scroll frame reads nothing from the DOM
    let centres: number[] = [];
    const measure = () => {
      centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
    };
    const bend = () => {
      const mid = window.innerWidth / 2;
      const x = gsap.getProperty(row, "x") as number;
      cards.forEach((_, i) => {
        // -1 at the left edge of the screen, 0 in the middle, 1 at the right edge
        const d = gsap.utils.clamp(-1.6, 1.6, (centres[i] + x - mid) / mid);
        setters[i].rot(d * -32);
        setters[i].z(-(Math.abs(d) ** 1.6) * 260);
        setters[i].y(Math.abs(d) * 24);
      });
    };

    const ctx = gsap.context(() => {
      const distance = () => row.scrollWidth - window.innerWidth + window.innerWidth * 0.1;
      gsap.to(row, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: bend,
          onRefresh: () => { measure(); bend(); },
        },
      });
      gsap.from(".cg-head > *", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 70%" } });
    }, el);
    measure();
    bend();
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex h-[100svh] min-h-[640px] flex-col justify-center overflow-hidden bg-noir" aria-labelledby="gallery-title">
      <div className="cg-head mx-auto mb-8 w-full max-w-[1500px] px-5 md:mb-12 md:px-10">
        <h2 id="gallery-title" className="type-title text-foreground">
          Worn every day, <span className="type-accent gold-text">noticed every time.</span>
        </h2>
      </div>
      <div className="[perspective:1400px] motion-reduce:overflow-x-auto" data-lenis-prevent-touch>
        <div ref={track} className="flex w-max gap-4 px-[8vw] [transform-style:preserve-3d] md:gap-6">
          {frames.map((f) => (
            <figure key={f.src} className="cg-card relative h-[52svh] w-[64vw] shrink-0 overflow-hidden will-change-transform sm:w-[42vw] md:h-[56svh] md:w-[22vw]">
              <img src={f.src} alt={f.alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurvedGallery;
