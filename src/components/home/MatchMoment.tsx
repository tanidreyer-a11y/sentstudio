import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, useMotion } from "@/lib/motion";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
import desk from "@/assets/editorial/desk.webp";
import bracelet from "@/assets/editorial/hand-bracelet.webp";
import car from "@/assets/editorial/car-bonnet.webp";
import pear from "@/assets/editorial/pear-coffee.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";
import portrait from "@/assets/editorial/woman-portrait.webp";

/** x and y are the distance from the middle of the screen; "at" is where in the scroll each photo reaches you. */
const photos = [
  { src: citrus, x: -33, y: -24, at: 0.2 }, { src: portrait, x: 32, y: -20, at: 0.32 },
  { src: car, x: -36, y: 24, at: 0.46 }, { src: rose, x: 35, y: 26, at: 0.58 },
  { src: bracelet, x: -30, y: -30, at: 0.72 }, { src: desk, x: 31, y: -28, at: 0.84 },
  { src: pear, x: -34, y: 27, at: 0.96 }, { src: flatlay, x: 33, y: 25, at: 1.08 },
];

/** Photos fly past from far away, one at a time, while the question lands in the middle: too many to choose, so let us. */
const MatchMoment = () => {
  const root = useRef<HTMLElement>(null);
  useMotion(root, (el) => {
    const cards = gsap.utils.toArray<HTMLElement>(".mm-card");
    const ease = gsap.utils.clamp(0, 1);
    const draw = (p: number) => cards.forEach((c, i) => {
      const t = (p - photos[i].at) / 0.62 + 1; // 0 far away, 1 passing the screen
      const o = ease(t * 2.2) * ease((1.02 - t) * 6);
      c.style.visibility = o > 0.01 ? "visible" : "hidden";
      if (o <= 0.01) return;
      c.style.opacity = o.toFixed(3);
      c.style.transform = `translate(-50%,-50%) translate3d(0,0,${(-850 + t * 1150).toFixed(1)}px)`;
    });
    draw(0);
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 55%", end: "bottom bottom", scrub: true, onUpdate: (s) => draw(s.progress), onRefresh: (s) => draw(s.progress) } })
      .fromTo(".mm-one", { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.16 }, 0.14)
      .fromTo(".mm-two", { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.16 }, 0.36)
      .fromTo(".mm-more", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.56)
      .to({}, { duration: 0.32 }, 0.68);
  });
  return (
    <section ref={root} className="relative h-[260svh] bg-noir motion-reduce:h-auto" aria-labelledby="match-title">
      <div className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        <div aria-hidden className="absolute inset-0 [perspective:1000px]">
          {photos.map((p, i) => (
            <img key={p.src} src={p.src} alt="" loading="lazy" decoding="async" className={`mm-card absolute aspect-[4/5] w-[34vw] object-cover brightness-[0.8] md:w-[14vw] ${i > 3 ? "motion-reduce:hidden" : ""}`}
              style={{ left: `${50 + p.x}%`, top: `${50 + p.y}%`, transform: "translate(-50%,-50%)" }} />
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(46%_42%_at_50%_50%,rgb(12_12_14/0.82),transparent)]" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
          <h2 id="match-title" className="font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[1] tracking-[-0.02em] text-foreground">
            <span className="mm-one block">Not sure yet?</span>
            <span className="mm-two block">Let us <em className="gold-text">match you.</em></span>
          </h2>
          <div className="mm-more mt-7">
            <p className="mx-auto max-w-md leading-relaxed text-foreground">Tell us what you like to wear and where you're going. You'll get your matches in under a minute.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/find-my-scent" className="btn-gold">Find my scent</Link>
              <Link to="/quiz" className="btn-ghost bg-background/60">Take the quick quiz</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default MatchMoment;
