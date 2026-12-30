import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/motion";
// Stand-in portraits from Unsplash. These are not the reviewers: swap for real customer photos before launch.
import leila from "@/assets/people/woman-1.webp";
import blake from "@/assets/people/man-1.webp";
import kealen from "@/assets/people/man-2.webp";
import samantha from "@/assets/people/woman-2.webp";

/** One line from each real review; the full text is on /reviews. */
const reviews = [
  { name: "Leila", text: "Their scents not only smell phenomenal, but last incredibly long.", scent: "Good Girl", to: "/perfume/good-girl", img: leila },
  { name: "Blake", text: "Each scent feels carefully crafted and truly unforgettable.", scent: "Aventus", to: "/perfume/aventus", img: blake },
  { name: "Kealen", text: "Definitely my go-to spot for unique, long-lasting scents.", scent: "Sauvage", to: "/perfume/sauvage", img: kealen },
  { name: "Samantha", text: "The moment I smelled it, I was transported back to a joyful time in my life.", scent: "J'adore", to: "/perfume/jadore", img: samantha },
];
const n = reviews.length;

/**
 * Tanid's review reference: a row of small portraits, and the next one in line grows into the tall one.
 * The whole thing is one 16:9 stage, on phones too.
 */
const TestimonialsSection = () => {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const first = useRef(true);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".rv-p"));
    const place = (animate: boolean) => {
      const W = el.clientWidth, H = el.clientHeight;
      const phone = W < 640;
      // Phones have room for two waiting portraits, the rest queue out of sight
      const seen = phone ? 2 : n - 1;
      const tall = { w: phone ? W * 0.25 : W * 0.21, h: H };
      const small = { w: phone ? W * 0.14 : W * 0.115, h: H * (phone ? 0.32 : 0.29) };
      const gap = phone ? 6 : W * 0.012;
      const s = small.w / tall.w;
      const tallX = (small.w + gap) * seen;
      el.style.setProperty("--text-x", `${tallX + tall.w}px`);
      cards.forEach((card, i) => {
        card.style.width = `${tall.w}px`;
        card.style.height = `${tall.h}px`;
        // 0 is the tall portrait; 1 is next in line, right beside it
        const slot = (i - active + n) % n;
        const x = slot === 0 ? tallX : Math.max(0, seen - slot) * (small.w + gap);
        const cut = slot === 0 ? 0 : 100 - (small.h / s / tall.h) * 100;
        const to = { x, scale: slot === 0 ? 1 : s, "--cut": `${cut}%`, "--right": "0%", autoAlpha: slot > seen ? 0 : 1 };
        const img = card.firstElementChild as HTMLElement;
        const lift = { yPercent: slot === 0 ? 0 : cut * 0.86 };
        gsap.killTweensOf([card, img]);
        if (!animate) { gsap.set(card, to); gsap.set(img, lift); return; }
        const was = Number(card.dataset.slot);
        if (was === 0) {
          // The tall one closes towards the text, then waits at the far end of the row
          gsap.timeline()
            .to(card, { "--right": "100%", x: tallX + tall.w * 0.35, duration: 0.42, ease: "power3.in" })
            .set(card, { ...to, autoAlpha: 0 }).set(img, lift)
            .to(card, { autoAlpha: to.autoAlpha, duration: 0.35 });
        } else {
          gsap.to(card, { ...to, duration: 0.85, ease: "expo.inOut" });
          gsap.to(img, { ...lift, duration: 0.85, ease: "expo.inOut" });
        }
      });
      cards.forEach((card, i) => { card.dataset.slot = String((i - active + n) % n); });
    };
    place(!first.current && !prefersReducedMotion());
    first.current = false;
    const ro = new ResizeObserver(() => { if (el.clientWidth !== last) { last = el.clientWidth; place(false); } });
    let last = el.clientWidth;
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  const r = reviews[active];
  return (
    <section className="sec bg-background" aria-labelledby="reviews-title">
      <div className="mx-auto max-w-[1300px]">
        <div ref={stage} className="relative -mx-2 aspect-video md:mx-0 md:max-h-[78svh]">
          <div className="absolute left-0 top-[8%] flex items-start gap-3 md:top-[6%] md:gap-6">
            <h2 id="reviews-title" className="rotate-180 font-display text-xl leading-none text-foreground [writing-mode:vertical-rl] md:text-5xl">Reviews</h2>
            <span className="text-xs tabular-nums text-muted-foreground md:text-sm">{active + 1} / {n}</span>
          </div>
          {reviews.map((p, i) => (
            <button key={p.name} onClick={() => setActive(i)} aria-label={`Show ${p.name}'s review`} aria-pressed={i === active} className="rv-p group absolute bottom-0 left-0 overflow-hidden">
              <img src={p.img} alt="" loading="lazy" decoding="async" draggable={false} className="h-full w-full object-cover" />
              <span aria-hidden className={`rv-line ${i === active ? "opacity-0" : ""}`} />
            </button>
          ))}
          <div className="absolute inset-y-0 right-0 flex flex-col justify-between pl-3 md:pl-[4%]" style={{ left: "var(--text-x)" }}>
            <div key={active} aria-live="polite" className="pt-[2%] md:pt-[8%]">
              <p className="rv-in text-sm font-medium text-foreground md:text-lg">{r.name}</p>
              <p className="rv-in text-xs text-muted-foreground md:text-sm">wears {r.scent}</p>
              <blockquote className="mt-2 font-display text-[1.06rem] leading-[1.12] text-foreground md:mt-8 md:text-[clamp(1.8rem,3.1vw,3.2rem)]">
                {`“${r.text}”`.split(" ").map((w, i) => (
                  <span key={i}><span className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]"><span className="rv-w inline-block" style={{ animationDelay: `${140 + i * 28}ms` }}>{w}</span></span>{" "}</span>
                ))}
              </blockquote>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setActive((active + 1) % n)} aria-label="Next review" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 hover:scale-105 active:scale-95 md:h-14 md:w-14"><ArrowRight size={18} strokeWidth={1.75} /></button>
              <Link to={r.to} className="link-line hidden md:inline-flex">Try {r.scent}</Link>
            </div>
          </div>
        </div>
        <Link to="/reviews" className="link-line mt-6">Read the full reviews</Link>
      </div>
    </section>
  );
};
export default TestimonialsSection;
