import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, useMotion } from "@/lib/motion";
import necklace from "@/assets/editorial/gold-necklace.webp";
import dropper from "@/assets/editorial/dropper.webp";
import watch from "@/assets/editorial/hand-gold-watch.webp";

type Token = string | { em: string } | { img: string; w: number; pos: string };
const tokens: Token[] = [
  ..."A good scent".split(" "), { img: necklace, w: 1.8, pos: "50% 45%" }, ..."is not saved for".split(" "), { em: "Saturday." },
  ..."It is the oil".split(" "), { img: dropper, w: 2.5, pos: "50% 62%" }, ..."you wear to work, and the".split(" "),
  { em: "compliment" }, ..."you get".split(" "), { img: watch, w: 1.8, pos: "50% 45%" }, { em: "at six." },
];

const Line = ({ live }: { live?: boolean }) => (
  <p aria-hidden={!live} className={`col-start-1 row-start-1 text-center font-display text-[clamp(2.1rem,5.1vw,4.9rem)] leading-[1.14] tracking-[-0.015em] text-foreground ${live ? "" : "invisible"}`}>
    {tokens.map((t, i) =>
      typeof t === "string" ? (
        <span key={i}><span className={live ? "st-step" : ""}>{t}</span> </span>
      ) : "em" in t ? (
        <span key={i}><span className={`italic gold-text ${live ? "st-step" : ""}`}>{t.em}</span> </span>
      ) : (
        <span key={i}>
          <span className={`inline-block h-[0.74em] overflow-hidden rounded-full align-[-0.06em] ${live ? "st-step st-pill" : ""}`} data-w={t.w} style={{ width: `${t.w}em` }}>
            {live && <img src={t.img} alt="" className="h-full w-full object-cover" style={{ objectPosition: t.pos }} loading="lazy" />}
          </span>{" "}
        </span>
      ),
    )}
  </p>
);

/** Words light up in reading order; when a photo's turn comes it opens inside the sentence and the line makes room. */
const Statement = () => {
  const root = useRef<HTMLElement>(null);
  useMotion(root, (el) => {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 78%", scrub: true } });
    gsap.utils.toArray<HTMLElement>(".st-step").forEach((step, i) => {
      if (step.classList.contains("st-pill")) tl.fromTo(step, { width: 0 }, { width: `${step.dataset.w}em`, duration: 2.4 }, i);
      else tl.fromTo(step, { opacity: 0.13 }, { opacity: 1, duration: 2 }, i);
    });
    gsap.from(".st-after", { opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: ".st-after", start: "top 82%", once: true } });
  });
  return (
    <section ref={root} className="bg-background px-5 pb-20 pt-24 md:px-10 md:pb-28 md:pt-36">
      {/* the hidden copy holds the finished height, so opening photos never push the page */}
      <div className="mx-auto grid max-w-[1120px]"><Line /><Line live /></div>
      <div className="st-after mx-auto mt-12 max-w-md text-center">
        <p className="text-[0.98rem] leading-relaxed text-muted-foreground">We work in oil, without alcohol. It sits on the skin and wears close, and it starts at R120 a bottle.</p>
        <Link to="/about" className="mt-6 inline-flex min-h-11 items-center gap-2 border-b border-primary/50 text-sm text-gold-light transition-colors hover:border-primary">
          Our story <ArrowRight size={15} aria-hidden />
        </Link>
      </div>
    </section>
  );
};
export default Statement;
