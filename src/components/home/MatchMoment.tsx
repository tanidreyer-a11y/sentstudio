import { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap, useMotion } from "@/lib/motion";
import { getBottle } from "@/lib/perfume-images";
import Dust from "@/components/motion/Dust";

/** A lit panel widens until it is the whole screen, holds, and the question lands over the bottle line by line. */
const MatchMoment = () => {
  const root = useRef<HTMLElement>(null);
  useMotion(root, (el) => {
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 90%", end: "top top", scrub: true } })
      .fromTo(".mm-panel", { clipPath: "inset(16% 31% 16% 31%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
      .fromTo(".mm-bottle", { scale: 1.28 }, { scale: 1 }, 0);
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top top", end: "+=90%", pin: true, anticipatePin: 1, scrub: true } })
      .fromTo(".mm-one", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.02)
      .fromTo(".mm-two", { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.28)
      .fromTo(".mm-more", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.2 }, 0.52)
      .to({}, { duration: 0.28 });
  });
  return (
    <section ref={root} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-background" aria-labelledby="match-title">
      <div className="mm-panel absolute inset-0" style={{ background: "radial-gradient(62% 74% at 50% 50%, #4a4a52, #29292d 46%, #17171a 86%)" }}>
        <Dust />
        <div className="absolute inset-0 grid place-items-center">
          <img src={getBottle("women", "100ml")} alt="" loading="lazy" className="mm-bottle bottle-shadow h-[62svh] w-auto rotate-[11deg] brightness-[0.62]" />
        </div>
      </div>
      <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
        <h2 id="match-title" className="font-display text-[clamp(3.2rem,8.4vw,8.2rem)] leading-[1.02] tracking-[-0.02em] text-foreground [text-shadow:0_2px_24px_rgb(0_0_0/0.55)]">
          <span className="mm-one block">Not sure yet?</span>
          <span className="mm-two block">Let us <em className="gold-text">match you.</em></span>
        </h2>
        <div className="mm-more mt-8">
          <p className="mx-auto max-w-md leading-relaxed text-foreground [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">Tell us what you like to wear and where you're going. You'll get your matches in under a minute.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/find-my-scent" className="btn-gold">Find my scent</Link>
            <Link to="/quiz" className="btn-ghost bg-background/60">Take the quick quiz</Link>
          </div>
        </div>
      </div>
    </section>
  );
};
export default MatchMoment;
