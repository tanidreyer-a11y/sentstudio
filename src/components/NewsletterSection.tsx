import { useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { gsap, useMotion } from "@/lib/motion";
import { getBottle } from "@/lib/perfume-images";
import ConsentCheck from "@/components/ConsentCheck";
import Dust from "@/components/motion/Dust";
import RiseTitle from "@/components/motion/RiseTitle";

const NewsletterSection = () => {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);

  useMotion(root, (el) => {
    gsap.from(".nl-bottle", { yPercent: 10, rotation: 22, opacity: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 65%", once: true } });
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !consent) return;
    setLoading(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: email.trim().toLowerCase() });
    setLoading(false);
    if (error) {
      if (error.code === "23505") toast({ title: "You're already on the list", description: "This email is signed up." });
      else toast({ title: "That didn't go through", description: "Please try again in a moment.", variant: "destructive" });
      return;
    }
    toast({ title: "You're on the list", description: "We'll email you when new oils arrive." });
    setEmail("");
    setConsent(false);
  };

  return (
    <section ref={root} className="relative overflow-hidden bg-background px-5 py-24 md:px-10 md:py-32" aria-labelledby="newsletter-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-10 md:grid-cols-2">
        <div>
          <RiseTitle id="newsletter-title" parts={[{ text: "Be first to try" }, { text: "what's new", em: true, br: true }]} />
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">New oils, restocks and offers by email.</p>
          <form onSubmit={handleSubmit} className="mt-8 max-w-lg">
            <label htmlFor="newsletter-email" className="mb-2 block text-sm text-foreground">Email address</label>
            <div className="flex rounded-full border border-input bg-card p-1 focus-within:border-primary">
              <input id="newsletter-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="min-w-0 flex-1 rounded-full bg-transparent px-5 text-base text-foreground outline-none" />
              <button type="submit" disabled={loading} className="btn-gold shrink-0 disabled:opacity-60">{loading ? "Joining" : "Join"}</button>
            </div>
            <div className="mt-5">
              <ConsentCheck checked={consent} onChange={setConsent}>Scent Studio may email me about new oils and offers. I can unsubscribe at any time.</ConsentCheck>
            </div>
          </form>
        </div>
        <div className="relative flex h-[62svh] max-h-[640px] items-center justify-center">
          <div aria-hidden className="key-light absolute inset-0" />
          <Dust />
          <img src={getBottle("women", "100ml")} alt="Scent Studio 100ml bottle with a gold cap" loading="lazy" className="nl-bottle bottle-shadow relative h-[90%] w-auto rotate-[14deg]" />
        </div>
      </div>
    </section>
  );
};
export default NewsletterSection;
