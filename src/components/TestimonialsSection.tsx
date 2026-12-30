import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import RiseTitle from "@/components/motion/RiseTitle";
import { cn } from "@/lib/utils";
import rose from "@/assets/editorial/red-rose.webp";
import shelf from "@/assets/editorial/bookshelf.webp";
import watch from "@/assets/editorial/hand-gold-watch.webp";
import necklace from "@/assets/editorial/gold-necklace.webp";

/** One line from each real review; the full text is on /reviews. */
const reviews = [
  { name: "Leila", text: "Their scents not only smell phenomenal, but last incredibly long.", scent: "Good Girl", to: "/perfume/good-girl", img: rose, pos: "50% 60%" },
  { name: "Blake", text: "Each scent feels carefully crafted and truly unforgettable.", scent: "Aventus", to: "/perfume/aventus", img: shelf, pos: "40% 50%" },
  { name: "Kealen", text: "Definitely my go-to spot for unique, long-lasting scents.", scent: "Sauvage", to: "/perfume/sauvage", img: watch, pos: "40% 60%" },
  { name: "Samantha", text: "The moment I smelled it, I was transported back to a joyful time in my life.", scent: "J'adore", to: "/perfume/jadore", img: necklace, pos: "40% 45%" },
];
const n = reviews.length;

/** Reviews as a deck of cards in depth. The front card slides out and goes to the back; swipe, arrows or names move it. */
const TestimonialsSection = () => {
  const deck = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const from = useRef<number | null>(null);

  useEffect(() => {
    if (!deck.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(deck.current);
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const next = (i + n) % n;
    if (next === active) return;
    setLeft(active);
    setActive(next);
  };
  const arrow = "grid h-12 w-12 place-items-center rounded-full border border-foreground/25 text-foreground transition-[background-color,color,border-color,transform] duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.95]";

  return (
    <section className="overflow-hidden bg-background px-5 pb-24 pt-4 md:px-10 md:pb-36" aria-labelledby="reviews-title">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <RiseTitle id="reviews-title" parts={[{ text: "What people" }, { text: "say", em: true }]} />
          <ul className="mt-10 hidden border-t border-border md:block">
            {reviews.map((r, i) => (
              <li key={r.name} className="border-b border-border">
                <button onClick={() => go(i)} aria-pressed={i === active} className="group flex min-h-16 w-full items-center justify-between gap-4 text-left">
                  <span className={cn("font-display text-3xl transition-[color,transform] duration-300", i === active ? "translate-x-3 italic text-gold-light" : "text-foreground/55 group-hover:translate-x-1.5 group-hover:text-foreground")}>{r.name}</span>
                  <span className={cn("text-sm transition-colors duration-300", i === active ? "text-foreground" : "text-muted-foreground")}>wears {r.scent}</span>
                </button>
              </li>
            ))}
          </ul>
          <Link to="/reviews" className="link-line mt-6 hidden md:inline-flex">Read the full reviews</Link>
        </div>

        <div>
          <div
            ref={deck}
            className="rv-deck relative mt-12 aspect-[4/5] touch-pan-y md:mt-16 md:aspect-[16/11]"
            onPointerDown={(e) => { from.current = e.clientX; }}
            onPointerUp={(e) => {
              const d = from.current === null ? 0 : e.clientX - from.current;
              from.current = null;
              if (Math.abs(d) > 45) go(active + (d < 0 ? 1 : -1));
            }}
            onPointerCancel={() => { from.current = null; }}
          >
            {reviews.map((r, i) => {
              const depth = (i - active + n) % n;
              const d = open ? depth : 0;
              return (
                <figure
                  key={r.name}
                  aria-hidden={depth !== 0}
                  onAnimationEnd={() => setLeft(null)}
                  className={cn("rv-card absolute inset-0 grid grid-rows-[1fr_auto] overflow-hidden border bg-card md:grid-cols-[0.82fr_1fr] md:grid-rows-1", depth === 0 ? "border-primary/40" : "border-border", left === i && depth !== 0 && "rv-leave")}
                  style={{ zIndex: n - depth, "--d": d } as React.CSSProperties}
                >
                  <img src={r.img} alt="" draggable={false} loading="lazy" decoding="async" className="h-full min-h-0 w-full object-cover" style={{ objectPosition: r.pos }} />
                  <div className="flex flex-col justify-between gap-6 p-6 md:p-10">
                    <blockquote className="font-display text-[1.7rem] leading-[1.12] text-foreground md:text-[clamp(1.8rem,2.5vw,2.7rem)]">“{r.text}”</blockquote>
                    <figcaption className="flex items-end justify-between gap-4 text-sm text-muted-foreground">
                      <span><span className="block text-base text-foreground">{r.name}</span>wears our oil inspired by {r.scent}</span>
                      <Link to={r.to} draggable={false} tabIndex={depth === 0 ? 0 : -1} className="link-line shrink-0">Try it</Link>
                    </figcaption>
                  </div>
                </figure>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 md:justify-end">
            <Link to="/reviews" className="link-line md:hidden">Read the full reviews</Link>
            <div className="flex gap-3">
              <button onClick={() => go(active - 1)} aria-label="Previous review" className={arrow}><ArrowLeft size={18} strokeWidth={1.5} /></button>
              <button onClick={() => go(active + 1)} aria-label="Next review" className={arrow}><ArrowRight size={18} strokeWidth={1.5} /></button>
            </div>
          </div>
          <p className="sr-only" aria-live="polite">{reviews[active].name}: {reviews[active].text}</p>
        </div>
      </div>
    </section>
  );
};
export default TestimonialsSection;
