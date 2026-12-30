import { useRef } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { gsap, useMotion } from "@/lib/motion";
import { useCart } from "@/contexts/CartContext";
import { getPerfumeById } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import wood from "@/assets/editorial/aventus-wood.webp";

/** One scent up close: the camera starts on the bottle and pulls back as you scroll until the whole hollow of bark is in view. */
const Spotlight = ({ id = "aventus" }: { id?: string }) => {
  const root = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const perfume = getPerfumeById(id);
  const profile = getProfile(id);

  useMotion(root, (el) => {
    const scrub = { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true };
    gsap.fromTo(".sp-photo", { scale: 1.55 }, { scale: 1, ease: "none", scrollTrigger: scrub });
    gsap.fromTo(".sp-two", { xPercent: 12 }, { xPercent: 0, ease: "none", scrollTrigger: { ...scrub } });
    gsap.timeline({ scrollTrigger: { trigger: ".sp-info", start: "top 80%", once: true } })
      .from(".sp-rule", { scaleX: 0, transformOrigin: "left", duration: 0.8, stagger: 0.1, ease: "expo.out" })
      .from(".sp-note", { opacity: 0, x: 18, duration: 0.6, stagger: 0.1, ease: "power3.out" }, 0.12);
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    // The photo sits deeper than the words, so it moves less than the pointer does
    const x = gsap.quickTo(".sp-depth", "x", { duration: 1, ease: "power3.out" });
    const y = gsap.quickTo(".sp-depth", "y", { duration: 1, ease: "power3.out" });
    const move = (e: PointerEvent) => { x((0.5 - e.clientX / innerWidth) * 26); y((0.5 - e.clientY / innerHeight) * 18); };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  });

  if (!perfume || !profile) return null;
  const size = perfume.prices["50ml"] != null ? "50ml" : "30ml";
  const price = perfume.prices[size] ?? 0;
  const tiers: Array<[string, string[]]> = [["Top", profile.notes.top], ["Heart", profile.notes.middle], ["Base", profile.notes.base]];

  return (
    <section ref={root} className="relative overflow-hidden bg-noir md:min-h-[max(100svh,720px)]" aria-labelledby="spotlight-title">
      <div className="relative h-[72svh] min-h-[460px] overflow-hidden md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[58%]">
        <div className="sp-depth absolute -inset-4">
          <img src={wood} alt={`A Scent Studio oil inspired by ${perfume.name}, resting in a hollow of dark bark`} loading="lazy" decoding="async" className="sp-photo h-full w-full origin-[50%_56%] object-cover object-[50%_52%]" />
        </div>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,hsl(var(--noir)),transparent_38%,transparent_80%,hsl(var(--noir)))] md:bg-[linear-gradient(to_right,hsl(var(--noir)),transparent_38%),linear-gradient(to_top,hsl(var(--noir)),transparent_22%,transparent_80%,hsl(var(--noir)))]" />
      </div>
      <div className="relative z-10 mx-auto -mt-[16svh] flex max-w-[1500px] flex-col justify-center px-5 pb-20 md:mt-0 md:min-h-[max(100svh,720px)] md:px-10 md:py-24">
        <h2 id="spotlight-title" className="font-display leading-[0.9] tracking-[-0.03em]">
          <span className="block text-[11vw] text-foreground md:text-[min(5vw,10svh)]">Inspired by</span>
          <span className="sp-two gold-text block text-[25vw] md:text-[min(13vw,26svh)]">{perfume.name}</span>
        </h2>
        <div className="sp-info mt-7 md:mt-8 md:max-w-[31rem]">
          <p className="max-w-[46ch] leading-relaxed text-foreground/85">{profile.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button className="btn-gold" onClick={() => { addToCart({ perfumeId: perfume.id, name: perfume.name, size, price, gender: perfume.gender }); toast.success(`${perfume.name} ${size} added to your cart`); }}>Add {size}, R{price}</button>
            <Link to={`/perfume/${perfume.id}`} className="btn-ghost">See all sizes</Link>
          </div>
          <dl className="mt-7">
            {tiers.map(([label, notes]) => (
              <div key={label} className="relative py-3.5">
                <span aria-hidden className="sp-rule absolute inset-x-0 top-0 h-px bg-foreground/25" />
                <div className="sp-note grid grid-cols-[4rem_1fr] items-baseline gap-4">
                  <dt className="text-sm text-foreground/75">{label}</dt>
                  <dd className="font-display text-xl leading-snug text-foreground md:text-[1.4rem]">{notes.join(", ")}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
export default Spotlight;
