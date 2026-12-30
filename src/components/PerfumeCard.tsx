import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Perfume } from "@/data/perfumes";
import { getPricingTier, tierLabel } from "@/lib/pricing-tiers";
import { categoryLabel, getCategory } from "@/lib/perfume-images";
import ProductVisual from "@/components/ProductVisual";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type PerfumeCardProps = {
  perfume: Perfume;
  /** kept for older callers; the picture now always comes from ProductVisual */
  imageOverride?: string;
  cardClassName?: string;
  priority?: boolean;
};

const PerfumeCard = ({ perfume, cardClassName, priority }: PerfumeCardProps) => {
  const { addToCart } = useCart();
  const tier = getPricingTier(perfume);
  const category = getCategory(perfume);
  const defaultSize = perfume.prices["50ml"] != null ? "50ml" : perfume.prices["30ml"] != null ? "30ml" : "100ml";
  const defaultPrice = perfume.prices[defaultSize] || 0;
  const fromPrice = perfume.prices["30ml"] || perfume.prices["50ml"] || perfume.prices["100ml"];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ perfumeId: perfume.id, name: perfume.name, size: defaultSize, price: defaultPrice, gender: perfume.gender });
    toast.success(`${perfume.name} ${defaultSize} added to your cart`);
  };

  return (
    <article className={cn("group relative", cardClassName)}>
      <Link to={`/perfume/${perfume.id}`} className="block" aria-label={`${perfume.name}, from R${fromPrice}`}>
        <div className="relative aspect-[4/5] overflow-hidden">
          <div className="h-full w-full transition-transform duration-700 group-hover:scale-[1.03]" style={{ transitionTimingFunction: "var(--ease-out)" }}>
            <ProductVisual perfume={perfume} priority={priority} />
          </div>
          {tier !== "standard" && (
            <span className="absolute left-3 top-3 rounded-full border border-primary/40 bg-black/50 px-3 py-1 text-[0.65rem] tracking-[0.12em] text-gold-light backdrop-blur-sm">
              {tierLabel[tier]}
            </span>
          )}
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.7rem] tracking-[0.08em] text-muted-foreground">Inspired by</p>
            <h3 className="truncate font-display text-2xl leading-tight text-foreground transition-colors group-hover:text-gold-light">{perfume.name}</h3>
            <p className="mt-0.5 text-[0.78rem] text-muted-foreground">
              {categoryLabel[category]} · from <span className="text-primary">R{fromPrice}</span>
            </p>
          </div>
        </div>
      </Link>
      <button
        onClick={handleAddToCart}
        className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-black/50 text-foreground backdrop-blur-sm transition-[transform,background-color,color] duration-200 hover:bg-primary hover:text-primary-foreground active:scale-[0.94]"
        style={{ transitionTimingFunction: "var(--ease-out)" }}
        aria-label={`Add ${perfume.name} ${defaultSize} to cart, R${defaultPrice}`}
      >
        <Plus size={18} strokeWidth={1.5} />
      </button>
    </article>
  );
};

export default PerfumeCard;
