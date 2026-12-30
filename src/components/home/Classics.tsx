import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { getPerfumeById, type Perfume } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { useCart } from "@/contexts/CartContext";
import { categoryLabel, getCategory } from "@/lib/perfume-images";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import RiseTitle from "@/components/motion/RiseTitle";
import shelf from "@/assets/editorial/bookshelf.webp";
import roseCap from "@/assets/editorial/rose-gold-cap.webp";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
import desk from "@/assets/editorial/desk.webp";
import pear from "@/assets/editorial/pear-coffee.webp";
import car from "@/assets/editorial/car-bonnet.webp";
import necklace from "@/assets/editorial/gold-necklace.webp";
import watch from "@/assets/editorial/hand-gold-watch.webp";
import marble from "@/assets/editorial/marble-flatlay.webp";
import flatlay from "@/assets/editorial/black-flatlay.webp";
import bracelet from "@/assets/editorial/hand-bracelet.webp";

const photo: Record<string, string> = {
  aventus: shelf, "lady-million": roseCap, sauvage: citrus, "good-girl": rose, "bleu-de-chanel": desk, "black-opium": pear,
  "one-million": car, jadore: necklace, "eros-male": watch, "la-vie-est-belle": marble, "baccarat-rouge-540": flatlay, "coco-mademoiselle": bracelet,
};
const items = Object.keys(photo).map((id) => getPerfumeById(id)).filter(Boolean) as Perfume[];
const n = items.length;
const wrap = gsap.utils.wrap(0, n);

/**
 * Photos hung on the inside of a curved wall. It is one still object: scrolling passes it by.
 * Arrows, a swipe or a tap on a photo turn the wall.
 */
const Classics = () => {
  const stage = useRef<HTMLDivElement>(null);
  const pos = useRef({ v: 0 });
  const drag = useRef<{ x: number; from: number; t: number; lastX: number; speed: number } | null>(null);
  const moved = useRef(false);
  const unit = useRef(1);
  const [selected, setSelected] = useState(0);
  // Photos turned out of sight must still be ready, so they all load together one screen early
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!stage.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "120% 0px" });
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const draw = useCallback(() => {
    const el = stage.current;
    if (!el) return;
    const W = el.clientWidth;
    const phone = W < 768;
    const w = phone ? W * 0.215 : Math.min(W * 0.125, 220);
    const step = w + (phone ? 8 : W * 0.012);
    const radius = W * (phone ? 0.6 : 0.46);
    unit.current = step;
    el.style.perspective = `${W * (phone ? 0.62 : 0.52)}px`;
    Array.from(el.children).forEach((c, i) => {
      const card = c as HTMLElement;
      const s = gsap.utils.wrap(-n / 2, n / 2, i - pos.current.v) * step;
      const a = s / radius;
      const off = Math.abs(a) > 1.3;
      card.style.visibility = off ? "hidden" : "visible";
      if (off) return;
      card.style.width = `${w}px`;
      card.style.transform = `translate(-50%,-50%) translate3d(${Math.sin(a) * radius}px,0,${(1 - Math.cos(a)) * radius}px) rotateY(${-a}rad)`;
    });
  }, []);

  useLayoutEffect(() => {
    draw();
    const ro = new ResizeObserver(draw);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [draw]);
  useEffect(() => { const p = pos.current; return () => gsap.killTweensOf(p); }, []);

  const turnTo = (target: number) => {
    setSelected(wrap(target));
    gsap.to(pos.current, { v: target, duration: prefersReducedMotion() ? 0 : 0.75, ease: "power3.out", overwrite: true, onUpdate: draw });
  };
  const turn = (by: number) => turnTo(Math.round(pos.current.v) + by);

  const down = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gsap.killTweensOf(pos.current);
    moved.current = false;
    drag.current = { x: e.clientX, from: pos.current.v, t: e.timeStamp, lastX: e.clientX, speed: 0 };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!moved.current && Math.abs(dx) > 6) { moved.current = true; stage.current?.setPointerCapture(e.pointerId); }
    if (!moved.current) return;
    const dt = Math.max(1, e.timeStamp - d.t);
    d.speed = (e.clientX - d.lastX) / dt;
    d.t = e.timeStamp;
    d.lastX = e.clientX;
    pos.current.v = d.from - dx / unit.current;
    draw();
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    // A quick flick carries on for a photo or two
    turnTo(Math.round(pos.current.v - gsap.utils.clamp(-2, 2, (d.speed * 140) / unit.current)));
  };
  const tap = (i: number) => {
    if (moved.current) return;
    if (i === selected) navigate(`/perfume/${items[i].id}`);
    else turnTo(Math.round(pos.current.v) + gsap.utils.wrap(-n / 2, n / 2, i - selected));
  };

  const p = items[selected];
  const size = p.prices["50ml"] != null ? "50ml" : "30ml";
  const price = p.prices[size] ?? 0;
  const arrow = "absolute z-10 grid h-12 w-12 max-md:-bottom-[4.4rem] md:top-1/2 md:-translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_24px_rgb(0_0_0/0.5)] transition-transform duration-200 hover:scale-105 active:scale-95 md:h-14 md:w-14";

  return (
    <section className="sec !px-0 overflow-hidden bg-background" aria-labelledby="classics-title">
      <RiseTitle id="classics-title" className="px-5 text-center" parts={[{ text: "Start with a" }, { text: "classic", em: true }]} />
      <div className="relative mt-4 md:mt-2">
        <div ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          className="relative h-[70vw] max-h-[440px] cursor-grab touch-pan-y select-none active:cursor-grabbing md:h-[min(34vw,64svh)] md:max-h-none">
          {items.map((x, i) => (
            <button key={x.id} onClick={() => tap(i)} aria-label={i === selected ? `See ${x.name}` : `Show ${x.name}`} tabIndex={i === selected ? 0 : -1}
              className="group absolute left-1/2 top-1/2 aspect-[10/20] overflow-hidden bg-card will-change-transform md:aspect-[4/5]">
              <img src={photo[x.id]} alt={`Scent Studio oil inspired by ${x.name}`} loading={near ? "eager" : "lazy"} decoding="async" draggable={false} className="col-img h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <button onClick={() => turn(-1)} aria-label="Previous fragrance" className={`${arrow} left-3 md:left-8`}><ArrowLeft size={20} strokeWidth={1.75} /></button>
        <button onClick={() => turn(1)} aria-label="Next fragrance" className={`${arrow} right-3 md:right-8`}><ArrowRight size={20} strokeWidth={1.75} /></button>
      </div>
      <div key={p.id} className="pop-in mx-auto max-w-md px-5 text-center" aria-live="polite">
        <p className="text-sm text-muted-foreground">{p.gender === "men" ? "For him" : "For her"}, {categoryLabel[getCategory(p)].toLowerCase()}</p>
        <h3 className="mt-1 font-display text-[1.9rem] leading-[1.15] text-foreground md:text-5xl">{p.name}</h3>
        <p className="mx-auto mt-3 min-h-[3em] max-w-[30ch] md:max-w-[36ch] leading-relaxed text-muted-foreground">{getProfile(p.id)?.description.split(/[:.]/)[0]}.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button className="btn-gold" onClick={() => { addToCart({ perfumeId: p.id, name: p.name, size, price, gender: p.gender }); toast.success(`${p.name} ${size} added to your cart`); }}><Plus size={16} aria-hidden /> Add {size}, R{price}</button>
          <Link to={`/perfume/${p.id}`} className="btn-ghost">See the notes</Link>
        </div>
      </div>
    </section>
  );
};
export default Classics;
