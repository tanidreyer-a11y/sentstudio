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
import ProductStage from "@/components/ProductStage";
import { getPerfumeById, perfumes } from "@/data/perfumes";
import { categoryLabel, getCategory } from "@/lib/perfume-images";
import { getPricingTier, tierLabel } from "@/lib/pricing-tiers";
import { useCart } from "@/contexts/CartContext";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Size = "30ml" | "50ml" | "100ml";

/**
 * The Aventus card as a page: bottle in the middle with its ingredients around it,
 * name and buying on the left, the note pyramid on the right.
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
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(".ps-bottle", { yPercent: 8, opacity: 0, duration: 1.1, clearProps: "opacity" })
        .from(".pd-in", { opacity: 0, duration: 0.7, stagger: 0.05, ease: "power2.out" }, 0.1)
        .from(".ps-note", { opacity: 0, scale: 0.92, duration: 0.7, stagger: 0.07 }, 0.35)
        .from(".pd-note", { opacity: 0, x: 20, duration: 0.8, stagger: 0.1 }, 0.4);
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
  const category = getCategory(perfume);
  const tier = getPricingTier(perfume);
  const price = perfume.prices[selectedSize] || 0;
  const related = perfumes
    .filter((p) => p.id !== perfume.id && p.gender === perfume.gender && getCategory(p) === category)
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

        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[1fr_1.15fr_0.8fr] lg:items-center">
          <div className="order-first aspect-[4/5] lg:order-none lg:col-start-2 lg:row-start-1 lg:aspect-auto lg:h-[min(80svh,780px)]">
            <ProductStage perfume={perfume} size={selectedSize} notes={profile ? [profile.notes.top[0], profile.notes.middle[0], profile.notes.top[1], profile.notes.base[0], profile.notes.middle[1], profile.notes.base[1]].filter(Boolean) : []} />
          </div>

          <div className="lg:col-start-1 lg:row-start-1">
            <p className="pd-in flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>{perfume.gender === "men" ? "For him" : "For her"}, {categoryLabel[category].toLowerCase()}</span>
              {tier !== "standard" && <span className="rounded-full border border-primary/40 px-3 py-0.5 text-gold-light">{tierLabel[tier]}</span>}
            </p>
            <p className="pd-in mt-6 text-sm text-muted-foreground">Inspired by</p>
            <h1 className="pd-in font-display text-[clamp(3rem,5vw,5rem)] leading-[0.98] tracking-[-0.02em] text-foreground">{designerName(perfume)}</h1>
            <p className="pd-in mt-6 max-w-xl text-[1rem] leading-relaxed text-foreground/80">{productDescription(perfume)}</p>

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
                    `Hi Scent Studio! 🌟\n🧾 Ref: ${orderReference()}\n\nI'd like to order:\n• ${perfume.name} (${selectedSize}), R${price}\n\nPlease confirm availability, payment and delivery. Thank you!`,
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

          </div>

          {profile && (
            <div className="lg:col-start-3 lg:row-start-1">
              <dl>
                {([["Top", "first 15 minutes", profile.notes.top], ["Heart", "the next hours", profile.notes.middle], ["Base", "what stays", profile.notes.base]] as const).map(([label, when, notes]) => (
                  <div key={label} className="pd-note border-t border-border py-6 last:border-b">
                    <dt className="flex justify-between text-sm text-muted-foreground"><span className="text-foreground">{label}</span><span>{when}</span></dt>
                    <dd className="mt-2 font-display text-2xl leading-snug text-foreground">{notes.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Notes of the designer fragrance it is inspired by.</p>
            </div>
          )}
        </div>

        <div className="mt-20 max-w-3xl md:mt-28">
            <section aria-labelledby="perfume-faq">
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

        {related.length > 0 && (
          <section className="mt-28" aria-labelledby="related-title">
            <div className="mb-8 flex items-baseline justify-between border-b border-border pb-4">
              <h2 id="related-title" className="type-title text-foreground">
                More {categoryLabel[category].toLowerCase()} <span className="type-accent gold-text">{perfume.gender === "men" ? "for him" : "for her"}</span>
              </h2>
              <Link to={`/catalog/${perfume.gender}?category=${category}`} className="shrink-0 whitespace-nowrap text-sm text-muted-foreground hover:text-foreground">See all</Link>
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
