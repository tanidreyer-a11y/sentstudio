import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion, scrollToTarget, ScrollTrigger } from "@/lib/motion";
import LogoReveal, { REVEAL_OPENS, shouldReveal } from "@/components/motion/LogoReveal";
import light from "@/assets/hero/a-light.webp";
import wallLeft from "@/assets/hero/a-left.webp";
import wallRight from "@/assets/hero/a-right.webp";
import bottleA from "@/assets/hero/a-bottle.webp";
import gap from "@/assets/hero/a-gap.webp";
import rock from "@/assets/hero/b-rock.webp";
import bottleB from "@/assets/hero/b-bottle.webp";
import closeUp from "@/assets/hero/c-close.webp";
import closeBottle from "@/assets/hero/c-bottle.webp";

/* Everything below is in the pixels of the original photos (2720 x 1530; the close-up is 2336 x 1752).
   All three bottles are lined up on the printed SCENT STUDIO line: its centre, its width, its angle. */
const W = 2720;
const H = 1530;
const LABEL_A = { x: 1375, y: 764, w: 395, tilt: 11.5 };
const LABEL_B = { x: 1953, y: 805, w: 322 };
const LABEL_C = { x: 1178, y: 1107, w: 411 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 to 1 between a and b, eased at both ends */
const step = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** One bottle, three photos: held in the rock, standing on the stone, then alone in the dark. */
const HomeHero = () => {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = root.current;
    const box = stage.current;
    if (!section || !box) return;
    const q = (name: string) => box.querySelector<HTMLElement>(`[data-l="${name}"]`)!;
    const el = {
      light: q("light"), gap: q("gap"), left: q("left"), right: q("right"), a: q("a"), rock: q("rock"), word: q("word"), b: q("b"), c: q("c"), front: q("front"), top: q("top"),
      one: q("one"), two: q("two"), scent: q("scent"), studio: q("studio"), end: q("end"), fade: q("fade"),
    };
    const still = prefersReducedMotion();
    let vw = 0, vh = 0, phone = false, k = 1, progress = still ? 1 : 0;
    // Where each photo sits on this screen (top-left corner), and the three bottle poses
    let ax = 0, ay = 0, bx = 0, by = 0;
    let poseA = { x: 0, y: 0, w: 0 }, poseB = poseA, poseC = poseA;
    let sizeA = 1, sizeB = 1, sizeC = 1;

    const paint = (node: HTMLElement, opacity: number, transform?: string) => {
      const hidden = opacity < 0.004;
      node.style.visibility = hidden ? "hidden" : "visible";
      if (hidden) return;
      node.style.opacity = opacity.toFixed(3);
      if (transform) node.style.transform = transform;
    };

    const draw = () => {
      const p = progress;
      const open = step(p, 0.07, 0.31);
      const travel = step(p, 0.1, 0.35);
      const clear = step(p, 0.5, 0.63);
      const near = step(p, 0.53, 0.77);

      // The walls part and the daylight behind them dims into the second photo
      const slide = open * vw * (phone ? 0.95 : 0.66);
      const grow = 1 + open * 0.18;
      const wall = 1 - step(p, 0.25, 0.32);
      paint(el.light, 1 - step(p, 0.1, 0.23), `translate3d(${ax}px,${ay}px,0)`);
      paint(el.left, wall, `translate3d(${ax - slide}px,${ay}px,0) scale(${grow})`);
      paint(el.right, wall, `translate3d(${ax + 1180 * k + slide}px,${ay}px,0) scale(${grow})`);
      paint(el.gap, 1 - step(p, 0.07, 0.1), `translate3d(${ax + 980 * k - slide}px,${ay + 740 * k}px,0) scale(${grow})`);
      paint(el.rock, 1 - clear, `translate3d(${bx}px,${by}px,0)`);
      paint(el.word, step(p, 0.27, 0.38) * (1 - step(p, 0.48, 0.58)), `translate3d(${mix(6, -6, clamp((p - 0.27) / 0.3))}vw,0,0)`);

      // The bottle, on one continuous path
      const x = mix(mix(poseA.x, poseB.x, travel), poseC.x, near);
      const y = mix(mix(poseA.y, poseB.y, travel), poseC.y, near);
      const w = mix(mix(poseA.w, poseB.w, travel), poseC.w, near);
      const tilt = mix(LABEL_A.tilt, 0, travel);
      // Quick swaps: two labels half-shown at once would read as a double image
      const toB = step(p, 0.215, 0.245);
      const toC = step(p, 0.66, 0.72);
      const at = (lx: number, ly: number, size: number, label: number, turn: number) =>
        `translate3d(${x - lx * size}px,${y - ly * size}px,0) rotate(${turn}deg) scale(${w / (label * size)})`;
      paint(el.a, 1 - step(p, 0.245, 0.255), at(LABEL_A.x - 960, LABEL_A.y - 150, sizeA, LABEL_A.w, tilt - LABEL_A.tilt));
      paint(el.b, toB * (1 - step(p, 0.735, 0.77)), at(LABEL_B.x - 1720, LABEL_B.y - 280, sizeB, LABEL_B.w, tilt));
      paint(el.c, toC, at(LABEL_C.x, LABEL_C.y, sizeC, LABEL_C.w, 0));
      // The same bottle again, on its own layer, so SCENT can pass behind it
      paint(el.front, toC, at(LABEL_C.x - 880, LABEL_C.y - 440, sizeC, LABEL_C.w, 0));

      // Words
      const one = 1 - step(p, 0.05, 0.13);
      const two = step(p, 0.33, 0.4) * (1 - step(p, 0.48, 0.55));
      const name = step(p, 0.72, 0.86);
      const end = step(p, 0.82, 0.9);
      paint(el.one, one, `translate3d(0,${(1 - one) * -40}px,0)`);
      paint(el.two, two, `translate3d(${p < 0.44 ? (1 - two) * -36 : 0}px,0,0)`);
      paint(el.scent, name, `translate3d(0,${(1 - name) * 0.7}em,0)`);
      paint(el.studio, name, `translate3d(0,${(1 - name) * 0.7}em,0) scale(${mix(1.12, 1, name)})`);
      paint(el.top, phone ? 0 : 1 - name);
      paint(el.end, end, `translate3d(0,${(1 - end) * 20}px,0)`);
      paint(el.fade, end);
    };

    const size = (node: HTMLElement, w: number, h: number) => {
      node.style.width = `${w}px`;
      node.style.height = `${h}px`;
    };

    const measure = () => {
      vw = box.clientWidth;
      vh = box.clientHeight;
      phone = vw < 768;
      // Phones: a wide band showing the middle 72% of the landscape photo, like the headset site
      const band = phone ? (vw / 0.72) * (H / W) : vh;
      const bandTop = (vh - band) / 2;
      box.style.setProperty("--band", `${bandTop}px`);
      k = Math.max(vw / W, band / H);
      const place = (focus: number, at: number) => Math.min(0, Math.max(vw - W * k, vw * at - focus * k));
      ax = place(LABEL_A.x - 40, phone ? 0.5 : 0.56);
      ay = phone ? bandTop : (vh - H * k) / 2;
      bx = place(LABEL_B.x, phone ? 0.5 : 0.72);
      by = phone ? bandTop : (vh - H * k) * 0.7;
      poseA = { x: ax + LABEL_A.x * k, y: ay + LABEL_A.y * k, w: LABEL_A.w * k };
      poseB = { x: bx + LABEL_B.x * k, y: by + LABEL_B.y * k, w: LABEL_B.w * k };
      // Upright tablets close the same way phones do: words across the screen, copy underneath
      const upright = phone || vw < vh;
      const wide = upright ? Math.min(vw * 0.46, vh * 0.215) : Math.min(vh * 0.265, vw * 0.2);
      poseC = { x: vw / 2, y: vh * (upright ? 0.53 : 0.68), w: wide };
      // The words are placed from the bottle itself: SCENT at the cap, STUDIO across the base
      box.style.setProperty("--name", `${upright ? Math.min(vw * 0.196, vh * 0.13) : Math.min(vh * 0.19, vw * 0.115)}px`);
      box.style.setProperty("--cap", `${poseC.y - wide * 1.555}px`);
      box.style.setProperty("--base", `${poseC.y + wide * 0.29}px`);

      size(el.light, W * k, H * k);
      size(el.left, 1500 * k, H * k);
      size(el.right, 1540 * k, H * k);
      size(el.gap, 180 * k, 280 * k);
      size(el.rock, W * k, H * k);
      sizeA = k;
      sizeB = Math.max(k, poseC.w / LABEL_B.w);
      sizeC = poseC.w / LABEL_C.w;
      size(el.a, 760 * sizeA, 1260 * sizeA);
      size(el.b, 460 * sizeB, 1030 * sizeB);
      size(el.c, 2336 * sizeC, 1752 * sizeC);
      size(el.front, 580 * sizeC, 850 * sizeC);
      el.front.style.transformOrigin = `${(LABEL_C.x - 880) * sizeC}px ${(LABEL_C.y - 440) * sizeC}px`;
      el.a.style.transformOrigin = `${(LABEL_A.x - 960) * sizeA}px ${(LABEL_A.y - 150) * sizeA}px`;
      el.b.style.transformOrigin = `${(LABEL_B.x - 1720) * sizeB}px ${(LABEL_B.y - 280) * sizeB}px`;
      el.c.style.transformOrigin = `${LABEL_C.x * sizeC}px ${LABEL_C.y * sizeC}px`;
      draw();
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    if (still) return () => ro.disconnect();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section, start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (self) => { progress = self.progress; draw(); },
        onRefresh: (self) => { progress = self.progress; draw(); },
      });
      const wait = shouldReveal() ? REVEAL_OPENS + 0.25 : 0.1;
      gsap.from(".hero-line > span", { yPercent: 105, duration: 0.95, ease: "power4.out", stagger: 0.08, delay: wait });
      gsap.from(".hero-copy", { opacity: 0, y: 14, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: wait + 0.35, clearProps: "all" });
    }, section);
    return () => { ro.disconnect(); ctx.revert(); };
  }, []);

  const shop = (e: React.MouseEvent) => { e.preventDefault(); scrollToTarget("#shop-collection"); };
  const lines = (...text: string[]) => text.map((t) => (
    <span key={t} className="hero-line block overflow-hidden"><span className="block">{t}</span></span>
  ));

  return (
    <section ref={root} className="relative bg-[#0a0a0b]" style={{ height: "var(--hero-len)" }} aria-labelledby="hero-title">
      <LogoReveal />
      <h1 id="hero-title" className="sr-only">Scent Studio: designer-inspired perfume oils from R120</h1>

      <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Phones: the landscape photo plays in a band across the middle, words above and below it */}
        <div className="hero-band absolute inset-0">
          <img data-l="rock" src={rock} alt="" className="hero-layer" />
          <p data-l="word" aria-hidden className="hero-layer !top-[calc(50svh_-_24vw)] w-full select-none whitespace-nowrap text-center font-display text-[46vw] leading-[0.8] text-white/[0.045] md:!top-[16svh] md:text-[34vw]">Scent</p>
          <img data-l="light" src={light} alt="" className="hero-layer" />
          <img data-l="left" src={wallLeft} alt="" className="hero-layer" />
          <img data-l="gap" src={gap} alt="" className="hero-layer" />
          <img data-l="right" src={wallRight} alt="" className="hero-layer" />
        </div>

        <img data-l="c" src={closeUp} alt="" className="hero-layer" />
        <p data-l="scent" aria-hidden className="hero-layer hero-name hero-glow select-none !top-[calc(var(--cap)_-_0.76em)]">SCENT</p>
        <img data-l="front" src={closeBottle} alt="" className="hero-layer" />
        <img data-l="b" src={bottleB} alt="" className="hero-layer" />
        <img data-l="a" src={bottleA} alt="Scent Studio perfume bottle with a black knurled cap, held in a crack between two walls of black rock" {...{ fetchpriority: "high" }} className="hero-layer" />

        <div data-l="top" aria-hidden className="hero-layer h-[24svh] w-full bg-gradient-to-b from-[#0a0a0b] from-15% via-[#0a0a0b]/75 via-50% to-transparent" />
        <div data-l="fade" aria-hidden className="hero-layer !bottom-0 !top-auto h-[46%] w-full bg-gradient-to-t from-[#0a0a0b] from-35% via-[#0a0a0b]/80 via-60% to-transparent" />
        <p data-l="studio" aria-hidden className="hero-layer hero-name select-none !top-[var(--base)]">STUDIO</p>

        <div data-l="one" className="hero-layer hero-split !bottom-8 w-full px-5 md:!bottom-auto md:!top-[34svh] md:w-[36vw] md:pl-10 md:pr-0">
          <p className="hero-caps">{lines("A scent", "that stays")}</p>
          <p className="hero-copy mt-4 max-w-[21rem] leading-relaxed text-foreground/85 md:mt-6">Perfume oils inspired by the scents you already love. From R120.</p>
          <a href="#shop-collection" onClick={shop} className="hero-copy btn-gold mt-5 md:mt-8">Shop the collection <ArrowRight size={16} aria-hidden /></a>
        </div>

        <div data-l="two" className="hero-layer hero-split !bottom-8 w-full px-5 md:!bottom-auto md:!top-[34svh] md:w-[46vw] md:pl-10 md:pr-0">
          <p className="hero-caps">Pure oil.<br />No harsh alcohol.</p>
          <p className="mt-4 max-w-[21rem] leading-relaxed text-foreground/85 md:mt-6">It sinks into your skin instead of evaporating into the air.</p>
          <Link to="/find-my-scent" className="btn-ghost mt-5 md:mt-8">Find my scent</Link>
        </div>

        <div data-l="end" className="hero-layer !bottom-0 !top-auto w-full md:landscape:!bottom-auto md:landscape:!top-[40svh]">
          <div className="mx-auto flex max-w-[1500px] flex-col items-center gap-5 px-5 pb-10 text-center md:landscape:flex-row md:landscape:items-start md:landscape:justify-between md:landscape:px-10 md:landscape:pb-0 md:landscape:text-left">
            <div className="md:landscape:w-[17rem]">
              <p className="mx-auto mb-5 max-w-[24rem] leading-relaxed text-foreground/85">Musky, fresh, luxury and sweet. Pure perfume oil, from R120.</p>
              <a href="#shop-collection" onClick={shop} className="btn-gold">Shop the collection <ArrowRight size={16} aria-hidden /></a>
            </div>
            <p className="hidden w-[17rem] leading-relaxed text-foreground/85 md:landscape:block">Made to be remembered. It sinks into your skin instead of evaporating into the air.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HomeHero;
