import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger, useMotion } from "@/lib/motion";
import RiseTitle from "@/components/motion/RiseTitle";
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

const frames: Array<{ src: string; alt: string; pos?: string }> = [
  { src: handWatch, alt: "A man's hand with a gold watch holding a Scent Studio bottle" },
  { src: necklace, alt: "A woman with a gold chain holding a Scent Studio bottle" },
  { src: carBonnet, alt: "An amber Scent Studio oil on the bonnet of a black car" },
  { src: pearCoffee, alt: "Two Scent Studio bottles on marble with a pear and coffee beans" },
  { src: bracelet, alt: "A hand with a gold bracelet holding a gold-capped bottle in warm light" },
  { src: rose, alt: "A Scent Studio bottle beside a red rose in low light" },
  { src: ivory, alt: "A clear Scent Studio oil set into a piece of driftwood", pos: "100% 50%" },
  { src: citrus, alt: "A Scent Studio bottle lying with lemon, mint and vanilla pods" },
  { src: roseCap, alt: "Close-up of a rose gold knurled cap beside a rose petal" },
  { src: marble, alt: "A Scent Studio bottle on marble with coffee, jasmine and vanilla" },
  { src: amberStone, alt: "An amber Scent Studio oil on pale stone" },
  { src: flatlay, alt: "A Scent Studio bottle lying on black stone with a glass droplet" },
];

/**
 * The Exotica strip: photos hung on the inside of a curved wall. The middle is small and flat, the
 * edges come towards you and turn in. Scroll travels the row; the curve itself never moves.
 */
const CurvedGallery = () => {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  // Every card can be swung into view at once, so they all load together one screen before the section
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "120% 0px" });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useMotion(root, (el) => {
    const row = track.current;
    if (!row) return;
    const cards = Array.from(row.querySelectorAll<HTMLElement>(".cg-card"));
    let centres: number[] = [];
    let mid = 0;
    let radius = 1;
    let loop = 1;
    const measure = () => {
      mid = el.clientWidth / 2;
      radius = Math.max(el.clientWidth * 0.74, 460);
      centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
      // one full lap of the wall, so it is never empty at either end
      loop = centres[centres.length - 1] - centres[0] + (centres[1] - centres[0]);
    };
    // Each card's place along the row becomes an angle on the wall
    const bend = (progress: number) => {
      const shift = centres[0] + loop * progress * 0.7;
      cards.forEach((card, i) => {
        const s = gsap.utils.wrap(-loop / 2, loop / 2, centres[i] - shift);
        const a = gsap.utils.clamp(-1.25, 1.25, s / radius);
        const hidden = Math.abs(s / radius) > 1.25;
        card.style.visibility = hidden ? "hidden" : "visible";
        if (hidden) return;
        const x = mid + Math.sin(a) * radius - centres[i];
        const z = (1 - Math.cos(a)) * radius;
        card.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${-a}rad)`;
      });
    };
    measure();
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onRefresh: (self) => { measure(); bend(self.progress); },
      onUpdate: (self) => bend(self.progress),
    });
    bend(st.progress);
    return () => cards.forEach((c) => c.removeAttribute("style"));
  });

  return (
    <section ref={root} className="relative h-[300svh] bg-noir motion-reduce:h-auto" aria-labelledby="gallery-title">
      <div className="sticky top-0 flex h-[100svh] min-h-[560px] flex-col justify-between overflow-hidden pb-[7svh] pt-[13svh]">
      <div className="px-5 text-center">
        <RiseTitle id="gallery-title" parts={[{ text: "Worn every day," }, { text: "noticed every time", em: true, br: true }]} />
        <Link to="/catalog/men" className="btn-gold mt-7">Browse all 147 oils <ArrowRight size={16} aria-hidden /></Link>
      </div>
      <div className="[perspective:1500px] motion-reduce:overflow-x-auto" style={{ perspectiveOrigin: "50% 50%" }}>
        <div ref={track} className="flex w-max gap-3 [transform-style:preserve-3d] md:gap-4">
          {frames.map((f) => (
            <figure key={f.src} className="cg-card group aspect-[9/16] h-[44svh] shrink-0 overflow-hidden bg-card will-change-transform">
              <img src={f.src} alt={f.alt} style={{ objectPosition: f.pos }} className="col-img h-full w-full object-cover" loading={near ? "eager" : "lazy"} decoding="async" />
            </figure>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};

export default CurvedGallery;
