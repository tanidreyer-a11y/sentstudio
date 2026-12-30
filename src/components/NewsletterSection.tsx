import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { gsap, useMotion } from "@/lib/motion";
import ConsentCheck from "@/components/ConsentCheck";
import RiseTitle from "@/components/motion/RiseTitle";
import Tilt from "@/components/motion/Tilt";
import marble from "@/assets/editorial/marble-flatlay.webp";
import necklace from "@/assets/editorial/gold-necklace.webp";
import car from "@/assets/editorial/car-bonnet.webp";

const prints = [
  { src: car, alt: "A Scent Studio oil on the bonnet of a black car", x: -52, r: -13, z: -120 },
  { src: marble, alt: "A gold-capped Scent Studio oil on marble with jasmine and vanilla", x: 52, r: 13, z: -120 },
  { src: necklace, alt: "A woman with a gold chain holding a Scent Studio bottle", x: 0, r: 0, z: 0 },
];

const NewsletterSection = () => {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  // Three prints dealt from one pile, opening like a hand of cards as they come into view
  useMotion(root, () => {
    gsap.from(".nl-print", { xPercent: 0, rotation: 0, z: 0, ease: "none", scrollTrigger: { trigger: ".nl-fan", start: "top 95%", end: "center 55%", scrub: true } });
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) return;
    setLoading(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: email.trim().toLowerCase() });
    setLoading(false);
    if (error && error.code !== "23505") {
      toast({ title: "That didn't go through", description: "Please try again in a moment.", variant: "destructive" });
      return;
    }
    setJoined(true);
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-background px-5 py-20 md:px-10 md:py-32" aria-labelledby="newsletter-title">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div className="nl-fan flex justify-center py-6 md:order-none">
          <Tilt max={9} className="relative aspect-[4/5] w-[52vw] max-w-[330px] [transform-style:preserve-3d] md:w-[23vw]">
            {prints.map((p) => (
              <div key={p.src} className="nl-print absolute inset-0 overflow-hidden border border-foreground/15 bg-card shadow-2xl" style={{ transform: `translateX(${p.x}%) translateZ(${p.z}px) rotate(${p.r}deg)` }}>
                <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </div>
            ))}
          </Tilt>
        </div>
        <div>
          <RiseTitle id="newsletter-title" parts={[{ text: "Be first to try" }, { text: "what's new", em: true, br: true }]} />
          {joined ? (
            <p role="status" className="pop-in mt-8 flex max-w-lg items-center gap-4 border border-primary/40 bg-card p-5 text-foreground">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><Check size={18} aria-hidden /></span>
              You're on the list. We'll email you when new oils arrive.
            </p>
          ) : (
            <>
              <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">New oils, restocks and offers by email.</p>
              <form onSubmit={handleSubmit} className="mt-7 max-w-lg">
                <label htmlFor="newsletter-email" className="mb-2 block text-sm text-foreground">Email address</label>
                <div className="flex rounded-full border border-input bg-card p-1 transition-[border-color,box-shadow] duration-200 focus-within:border-primary focus-within:shadow-[0_0_0_4px_hsl(var(--gold)/0.14)]">
                  <input id="newsletter-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-base text-foreground outline-none" />
                  <button type="submit" disabled={loading} className="btn-gold shrink-0 disabled:opacity-60">{loading ? "Joining" : "Join"}</button>
                </div>
                <div className="mt-5">
                  <ConsentCheck checked={consent} onChange={setConsent}>Scent Studio may email me about new oils and offers. I can unsubscribe at any time.</ConsentCheck>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
export default NewsletterSection;
