import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import RiseTitle from "@/components/motion/RiseTitle";
import { prefersReducedMotion, scrollToTarget } from "@/lib/motion";
import { cn } from "@/lib/utils";
import dropper from "@/assets/editorial/dropper.webp";
import citrus from "@/assets/editorial/citrus-dark.webp";
import rose from "@/assets/editorial/red-rose.webp";
import cap from "@/assets/editorial/rose-gold-cap.webp";
import books from "@/assets/editorial/bookshelf.webp";

const slides = [
  { src: dropper, label: "Pick your oils" },
  { src: citrus, label: "Fresh blends" },
  { src: rose, label: "Floral blends" },
];

/** Story bars fill along the top of the photo and hand over to the next one. */
const CraftStory = () => {
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(prefersReducedMotion);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (!frame.current) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <RiseTitle className="mb-10 text-center md:mb-14" parts={[{ text: "Craft your" }, { text: "own", em: true }]} />
      <div className="grid gap-8 md:grid-cols-[0.92fr_1fr] md:gap-10">
        <div ref={frame} className="relative aspect-[4/5] overflow-hidden bg-card md:aspect-auto md:h-[min(84svh,760px)]">
          {slides.map((s, i) => (
            <img key={s.src} src={s.src} alt="" loading="lazy" className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-700", i === active ? "opacity-100" : "opacity-0")} />
          ))}
          <div aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent" />
          <div className="absolute inset-x-4 top-1 flex gap-2">
            {slides.map((s, i) => (
              <button key={s.src} onClick={() => setActive(i)} aria-label={`Show photo: ${s.label}`} aria-current={i === active} className="flex h-11 flex-1 items-center">
                <span className="block h-0.5 w-full overflow-hidden bg-white/30">
                  <span
                    key={i === active ? "on" : "off"}
                    className={cn("block h-full bg-white", i === active ? "story-bar" : i > active && "scale-x-0")}
                    style={i === active ? { animationPlayState: paused || !seen ? "paused" : "running" } : undefined}
                    onAnimationEnd={() => setActive((i + 1) % slides.length)}
                  />
                </span>
              </button>
            ))}
          </div>
          <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play photos" : "Pause photos"} className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-black/60 text-white active:scale-[0.97]">
            {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          </button>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h3 className="font-display text-3xl leading-tight text-foreground md:text-[2.6rem]">One bottle, blended for you</h3>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-muted-foreground">Mix two or three of our oils into a scent that is yours. Choose the bottle, choose the oils, and set how strong you want it.</p>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-muted-foreground">30ml is R180, 50ml is R250 and 100ml is R490. We make it up once you order.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <img src={cap} alt="Close view of a knurled gold cap" loading="lazy" className="aspect-square w-full object-cover" />
            <img src={books} alt="A Scent Studio bottle on a black bookshelf" loading="lazy" className="aspect-square w-full object-cover" />
          </div>
          <button onClick={() => scrollToTarget("#blend-builder")} className="btn-gold self-start">Build your blend</button>
        </div>
      </div>
    </div>
  );
};
export default CraftStory;
