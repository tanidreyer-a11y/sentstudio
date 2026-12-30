import { useRef } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { gsap, useMotion } from "@/lib/motion";
import { useCart } from "@/contexts/CartContext";
import { getPerfumeById } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { getBottle } from "@/lib/perfume-images";
import Dust from "@/components/motion/Dust";
import RingBadge from "@/components/motion/RingBadge";

/** One scent up close: two huge lines close on each other as you scroll, the bottle drifts at its own pace in front. */
const Spotlight = ({ id = "aventus" }: { id?: string }) => {
  const root = useRef<HTMLElement>(null);
  const { addToCart } = useCart();
  const perfume = getPerfumeById(id);
  const profile = getProfile(id);

  useMotion(root, () => {
    const scrub = { trigger: ".sp-stage", start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo(".sp-two", { yPercent: 26 }, { yPercent: -26, ease: "none", scrollTrigger: scrub });
    gsap.fromTo(".sp-bottle", { yPercent: 12, rotation: 17 }, { yPercent: -10, rotation: 9, ease: "none", scrollTrigger: { ...scrub } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".sp-info", start: "top 82%", once: true } });
    tl.from(".sp-left > *", { opacity: 0, duration: 0.7, stagger: 0.07, ease: "power2.out" })
      .from(".sp-rule", { scaleX: 0, transformOrigin: "left", duration: 0.8, stagger: 0.12, ease: "expo.out" }, 0.1)
      .from(".sp-note", { opacity: 0, x: 18, duration: 0.7, stagger: 0.12, ease: "expo.out" }, 0.2);
  });

  if (!perfume || !profile) return null;
  const size = perfume.prices["50ml"] != null ? "50ml" : "30ml";
  const price = perfume.prices[size] ?? 0;
  const tiers: Array<[string, string[]]> = [["Top", profile.notes.top], ["Heart", profile.notes.middle], ["Base", profile.notes.base]];

  return (
    <section ref={root} className="relative overflow-hidden bg-background" style={{ background: "radial-gradient(70% 60% at 72% 32%, #45454c, #26262a 48%, #151518 88%)" }} aria-labelledby="spotlight-title">
      <Dust />
      <div className="sp-stage relative h-[86svh] min-h-[520px] md:h-[96svh]">
        <div aria-hidden className="absolute inset-x-0 top-[12svh] select-none px-5 font-display leading-[0.92] tracking-[-0.03em] md:top-[14svh] md:px-10">
          <p className="text-[19vw] text-foreground md:text-[13vw]">Inspired by</p>
          <p className="sp-two gold-text text-[27vw] md:pl-[13vw] md:text-[18vw]">Aventus</p>
        </div>
        <img src={getBottle("men", "100ml")} alt={`Scent Studio 100ml oil inspired by ${perfume.name}`} loading="lazy" className="sp-bottle bottle-shadow absolute right-[12vw] top-[34svh] h-[52svh] w-auto rotate-[13deg] md:right-[9vw] md:top-[12svh] md:h-[80svh]" />
      </div>
      <div className="sp-info relative mx-auto grid max-w-[1500px] gap-12 px-5 pb-24 md:grid-cols-[1fr_1fr_auto] md:items-end md:gap-16 md:px-10 md:pb-28">
        <div className="sp-left">
          <h2 id="spotlight-title" className="font-display text-5xl text-foreground md:text-6xl">{perfume.name}</h2>
          <p className="mt-2 text-sm text-foreground/85">{size} oil, R{price}</p>
          <p className="mt-5 max-w-[46ch] leading-relaxed text-foreground/80">{profile.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn-gold" onClick={() => { addToCart({ perfumeId: perfume.id, name: perfume.name, size, price, gender: perfume.gender }); toast.success(`${perfume.name} ${size} added to your cart`); }}>Add to cart</button>
            <Link to={`/perfume/${perfume.id}`} className="btn-ghost">See the notes</Link>
          </div>
        </div>
        <dl>
          {tiers.map(([label, notes]) => (
            <div key={label} className="relative py-5">
              <span aria-hidden className="sp-rule absolute inset-x-0 top-0 h-px bg-foreground/25" />
              <div className="sp-note grid grid-cols-[4.5rem_1fr] items-baseline gap-4">
                <dt className="text-sm text-foreground/75">{label}</dt>
                <dd className="font-display text-2xl leading-snug text-foreground">{notes.join(", ")}</dd>
              </div>
            </div>
          ))}
        </dl>
        <RingBadge id="ring-spot" to="/catalog/men" label="See all oils for him" text="All 83 for him • All 83 for him • " className="hidden lg:mr-20 lg:grid" />
      </div>
    </section>
  );
};
export default Spotlight;
