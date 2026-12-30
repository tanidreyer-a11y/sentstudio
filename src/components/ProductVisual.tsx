import type { CSSProperties } from "react";
import type { Perfume } from "@/data/perfumes";
import {
  BottleSize,
  familyTint,
  getBespokeImage,
  getBottle,
  getBottleSmall,
  getScentFamily,
} from "@/lib/perfume-images";
import { cn } from "@/lib/utils";

type Props = {
  perfume: Pick<Perfume, "id" | "name" | "gender" | "category">;
  size?: BottleSize;
  /** "card" uses the small file; "hero" the full one */
  variant?: "card" | "hero";
  className?: string;
  priority?: boolean;
};

/**
 * One product picture, everywhere. A bespoke photo if it exists, otherwise the real bottle
 * on a studio set lit in the colour of its scent family, so no two families look alike.
 */
const ProductVisual = ({ perfume, size = "50ml", variant = "card", className, priority }: Props) => {
  const bespoke = getBespokeImage(perfume.id);
  const alt = `Scent Studio oil inspired by ${perfume.name}`;

  if (bespoke) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden bg-noir", className)}>
        <img
          src={bespoke}
          alt={alt}
          className="h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }

  const family = getScentFamily(perfume);
  const src = variant === "hero" ? getBottle(perfume.gender, size) : getBottleSmall(perfume.gender, size);
  return (
    <div
      className={cn("studio-set grain relative flex h-full w-full items-end justify-center overflow-hidden", className)}
      style={{ "--set-tint": familyTint[family] } as CSSProperties}
    >
      <img
        src={src}
        alt={alt}
        className={cn(
          "bottle-shadow relative z-[1] w-auto object-contain",
          variant === "hero" ? "mb-[8%] h-[78%]" : "mb-[9%] h-[70%]",
        )}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      {/* the floor the bottle stands on */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-black/70 to-transparent" />
    </div>
  );
};

export default ProductVisual;
