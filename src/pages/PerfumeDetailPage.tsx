import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { ONLINE_PAYMENTS_ENABLED, orderReference, whatsAppLink } from "@/lib/ordering";
import Seo from "@/components/Seo";
import { DISCLAIMER, designerName, perfumeFaq, perfumeJsonLd, perfumeMeta, productDescription } from "@/lib/seo";
import { getProfile } from "@/data/perfume-profiles";
import { useState } from "react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { getPerfumeById } from "@/data/perfumes";
import { getPerfumeImage } from "@/lib/perfume-images";
import { getPricingTier, tierLabel } from "@/lib/pricing-tiers";
import { useCart } from "@/contexts/CartContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

const PerfumeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const perfume = getPerfumeById(id || "");
  const availableSizes = (["30ml", "50ml", "100ml"] as const).filter(s => perfume?.prices[s] != null);
  const [selectedSize, setSelectedSize] = useState<"30ml" | "50ml" | "100ml">(availableSizes.includes("50ml") ? "50ml" : availableSizes[0] || "30ml");

  if (!perfume) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="font-body text-muted-foreground">Perfume not found.</p>
      </div>
    );
  }

  const profile = getProfile(perfume.id);

  const handleAddToCart = () => {
    addToCart({
      perfumeId: perfume.id,
      name: perfume.name,
      size: selectedSize,
      price: perfume.prices[selectedSize] || 0,
      gender: perfume.gender,
    });
    toast.success(`${perfume.name} (${selectedSize}) added to cart`);
  };

  const sizes = availableSizes;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Seo meta={perfumeMeta(perfume)} jsonLd={perfumeJsonLd(perfume)} />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 font-sans text-sm tracking-wider text-muted-foreground hover:text-primary transition-colors mb-10"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Image */}
            <div className="bg-card aspect-square flex items-center justify-center border border-border overflow-hidden">
              {getPerfumeImage(perfume.gender, perfume.category) ? (
                <img
                  src={getPerfumeImage(perfume.gender, perfume.category)}
                  alt={perfume.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-8xl font-light text-primary/80">
                  {perfume.name.charAt(0)}
                </span>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-2">
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  {perfume.category} · {perfume.gender === "men" ? "For Him" : "For Her"}
                </p>
                {getPricingTier(perfume) !== "standard" && (
                  <span className={`px-3 py-1 font-sans text-[10px] tracking-[0.15em] uppercase ${
                    getPricingTier(perfume) === "ultra-premium"
                      ? "bg-primary/90 text-primary-foreground"
                      : "bg-secondary text-primary border border-primary/30"
                  }`}>
                    {tierLabel[getPricingTier(perfume)]}
                  </span>
                )}
              </div>
              <p className="font-sans text-xs tracking-wider text-muted-foreground/70 uppercase mb-1">Inspired by</p>
              <h1 className="font-display text-4xl md:text-5xl font-light text-foreground mb-4">
                {designerName(perfume)}
              </h1>
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
                {productDescription(perfume)}
              </p>

              {/* Notes: only real ones (perfume-profiles.ts); the data file notes are placeholders */}
              {profile && (
              <>
              <p className="font-sans text-[0.7rem] text-muted-foreground mb-2">Notes of the designer fragrance it is inspired by</p>
              <Tabs defaultValue="top" className="mb-8">
                <TabsList className="bg-secondary border border-border w-full">
                  <TabsTrigger value="top" className="flex-1 font-sans text-xs tracking-[0.2em] uppercase data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Top Notes
                  </TabsTrigger>
                  <TabsTrigger value="middle" className="flex-1 font-sans text-xs tracking-[0.2em] uppercase data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Middle Notes
                  </TabsTrigger>
                  <TabsTrigger value="base" className="flex-1 font-sans text-xs tracking-[0.2em] uppercase data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                    Base Notes
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="top" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {profile.notes.top.map((note) => (
                      <span key={note} className="px-4 py-2 bg-secondary border border-border font-body text-sm text-foreground">
                        {note}
                      </span>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="middle" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {profile.notes.middle.map((note) => (
                      <span key={note} className="px-4 py-2 bg-secondary border border-border font-body text-sm text-foreground">
                        {note}
                      </span>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="base" className="mt-4">
                  <div className="flex flex-wrap gap-2">
                    {profile.notes.base.map((note) => (
                      <span key={note} className="px-4 py-2 bg-secondary border border-border font-body text-sm text-foreground">
                        {note}
                      </span>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
              </>
              )}

              {/* Size Selector */}
              <div className="mb-8">
                <p className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Size</p>
                <div className="flex gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 border font-sans text-sm tracking-wider transition-all duration-300 ${
                        selectedSize === size
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {size} — R{perfume.prices[size]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase hover:bg-gold-light transition-colors duration-300"
              >
                Add to Cart — R{perfume.prices[selectedSize]}
              </button>

              {!ONLINE_PAYMENTS_ENABLED && (
                <>
                  <a
                    href={whatsAppLink(
                      `Hi Scent Studio! 🌟\n🧾 Ref: ${orderReference()}\n\nI'd like to order:\n• ${perfume.name} (${selectedSize}) — R${perfume.prices[selectedSize]}\n\nPlease confirm availability, payment and delivery. Thank you!`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full inline-flex items-center justify-center gap-3 py-4 border border-[#25D366] text-foreground font-sans text-sm tracking-[0.2em] uppercase hover:bg-[#25D366]/10 transition-colors duration-300"
                  >
                    <MessageCircle size={18} className="text-[#25D366]" />
                    Order on WhatsApp
                  </a>
                  <p className="mt-3 font-sans text-xs text-muted-foreground leading-relaxed">
                    Online card payments are temporarily unavailable. All orders are placed on WhatsApp for now.
                  </p>
                </>
              )}

              <section className="mt-10" aria-labelledby="perfume-faq">
                <h2 id="perfume-faq" className="font-display text-2xl font-light text-foreground mb-4">
                  Questions
                </h2>
                {perfumeFaq(perfume).map((f) => (
                  <details key={f.q} className="group border-b border-border py-4">
                    <summary className="cursor-pointer list-none font-sans text-sm text-foreground flex justify-between gap-4">
                      {f.q}
                      <span aria-hidden className="text-primary transition-transform duration-200 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </section>

              <p className="mt-6 pt-6 border-t border-border font-sans text-[0.7rem] text-muted-foreground/80 leading-relaxed">
                {DISCLAIMER}
              </p>
            </div>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default PerfumeDetailPage;
