import { useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { ONLINE_PAYMENTS_ENABLED, orderReference, whatsAppLink } from "@/lib/ordering";
import Seo from "@/components/Seo";
import { DISCLAIMER, designerName, perfumeFaq, perfumeJsonLd, perfumeMeta, productDescription } from "@/lib/seo";
import { getProfile } from "@/data/perfume-profiles";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import PerfumeCard from "@/components/PerfumeCard";
import ProductVisual from "@/components/ProductVisual";
import { getPerfumeById, perfumes } from "@/data/perfumes";
import { familyLabel, getScentFamily } from "@/lib/perfume-images";
import { getPricingTier, tierLabel } from "@/lib/pricing-tiers";
import { useCart } from "@/contexts/CartContext";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Size = "30ml" | "50ml" | "100ml";

/**
 * The Aventus card as a page: the bottle (or its bespoke photo) holds the left, the name, notes,
 * sizes and buy button stack on the right and stay in view while the picture scrolls past.
 */
const PerfumeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const perfume = getPerfumeById(id || "");
  const availableSizes = (["30ml", "50ml", "100ml"] as const).filter((s) => perfume?.prices[s] != null);
  const [selectedSize, setSelectedSize] = useState<Size>(availableSizes.includes("50ml") ? "50ml" : availableSizes[0] || "30ml");
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".pd-in", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06 });
      gsap.from(".pd-visual", { opacity: 0, scale: 0.98, duration: 1.2, ease: "expo.out" });
    }, el);
    return () => ctx.revert();
  }, [id]);

  if (!perfume) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Perfume not found.</p>
      </div>
    );
  }

  const profile = getProfile(perfume.id);
  const family = getScentFamily(perfume);
  const tier = getPricingTier(perfume);
  const price = perfume.prices[selectedSize] || 0;
  const related = perfumes
    .filter((p) => p.id !== perfume.id && p.gender === perfume.gender && getScentFamily(p) === family)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart({ perfumeId: perfume.id, name: perfume.name, size: selectedSize, price, gender: perfume.gender });
    toast.success(`${perfume.name} ${selectedSize} added to your cart`);
  };

  return (
    <div className="min-h-screen bg-background" ref={root}>
      <Header />
      <Seo meta={perfumeMeta(perfume)} jsonLd={perfumeJsonLd(perfume)} />
      <main className="mx-auto max-w-[1500px] px-5 pb-24 pt-24 md:px-10 md:pt-28">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowLeft size={16} strokeWidth={1.5} /> Back
        </button>

        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div className="pd-visual relative aspect-[4/5] overflow-hidden md:sticky md:top-24 md:self-start">
            <ProductVisual perfume={perfume} size={selectedSize} variant="hero" priority />
            <p aria-hidden className="pointer-events-none absolute inset-x-0 top-6 select-none text-center font-display text-[clamp(3rem,9vw,8rem)] leading-none tracking-[-0.03em] text-foreground/[0.07]">
              {perfume.name}
            </p>
          </div>

          <div className="md:py-6">
            <p className="pd-in flex flex-wrap items-center gap-3 text-[0.8rem] text-muted-foreground">
              <span>{perfume.gender === "men" ? "For him" : "For her"}</span>
              <span aria-hidden>·</span>
              <span>{familyLabel[family]}</span>
              {tier !== "standard" && (
                <span className="rounded-full border border-primary/40 px-3 py-0.5 text-gold-light">{tierLabel[tier]}</span>
              )}
            </p>
            <p className="pd-in mt-6 text-sm text-muted-foreground">Inspired by</p>
            <h1 className="pd-in type-display text-foreground">{designerName(perfume)}</h1>
            <p className="pd-in mt-6 max-w-xl text-[1rem] leading-relaxed text-foreground/80">{productDescription(perfume)}</p>

            {profile && (
              <dl className="pd-in mt-10 border-t border-border">
                {([["Top", profile.notes.top], ["Heart", profile.notes.middle], ["Base", profile.notes.base]] as const).map(([label, notes]) => (
                  <div key={label} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-border py-4">
                    <dt className="pt-1 text-[0.8rem] text-muted-foreground">{label}</dt>
                    <dd className="font-display text-xl text-foreground">{notes.join(", ")}</dd>
                  </div>
                ))}
                <p className="pt-3 text-[0.72rem] text-muted-foreground">Notes of the designer fragrance it is inspired by.</p>
              </dl>
            )}

            <fieldset className="pd-in mt-10">
              <legend className="mb-3 text-[0.8rem] text-muted-foreground">Size</legend>
              <div className="grid grid-cols-3 gap-2">
                {availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                    className={cn(
                      "flex min-h-[4.25rem] flex-col items-center justify-center border transition-colors duration-200",
                      selectedSize === size ? "border-primary bg-primary/10 text-foreground" : "border-border text-muted-foreground hover:border-primary/60",
                    )}
                  >
                    <span className="text-sm">{size}</span>
                    <span className={cn("font-display text-lg", selectedSize === size && "text-gold-light")}>R{perfume.prices[size]}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <button onClick={handleAddToCart} className="pd-in btn-gold mt-6 w-full">Add to cart · R{price}</button>

            {!ONLINE_PAYMENTS_ENABLED && (
              <>
                <a
                  href={whatsAppLink(
                    `Hi Scent Studio! 🌟\n🧾 Ref: ${orderReference()}\n\nI'd like to order:\n• ${perfume.name} (${selectedSize}) — R${price}\n\nPlease confirm availability, payment and delivery. Thank you!`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-3 w-full"
                >
                  <MessageCircle size={16} className="text-[#25D366]" /> Order on WhatsApp
                </a>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Online card payments are temporarily unavailable. All orders are placed on WhatsApp for now.
                </p>
              </>
            )}

            <section className="mt-14" aria-labelledby="perfume-faq">
              <h2 id="perfume-faq" className="font-display text-3xl text-foreground">Questions</h2>
              <div className="mt-4">
                {perfumeFaq(perfume).map((f) => (
                  <details key={f.q} className="group border-b border-border py-4">
                    <summary className="flex cursor-pointer list-none justify-between gap-4 text-[0.95rem] text-foreground">
                      {f.q}
                      <span aria-hidden className="text-primary transition-transform duration-200 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="mt-8 border-t border-border pt-6 text-[0.72rem] leading-relaxed text-muted-foreground/80">{DISCLAIMER}</p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28" aria-labelledby="related-title">
            <div className="mb-8 flex items-baseline justify-between border-b border-border pb-4">
              <h2 id="related-title" className="type-title text-foreground">
                More {familyLabel[family].toLowerCase()} <span className="type-accent gold-text">{perfume.gender === "men" ? "for him" : "for her"}</span>
              </h2>
              <Link to={`/catalog/${perfume.gender}?family=${family}`} className="text-sm text-muted-foreground hover:text-foreground">See all</Link>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 md:gap-x-6">
              {related.map((p) => (
                <PerfumeCard key={p.id} perfume={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
};

export default PerfumeDetailPage;
