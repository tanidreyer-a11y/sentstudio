import type { Perfume } from "@/data/perfumes";
import { getBespokeImage, getBottle, familyTint, getScentFamily, type BottleSize } from "@/lib/perfume-images";
import { cn } from "@/lib/utils";

const files = import.meta.glob("@/assets/ingredients/*.webp", { eager: true, import: "default" }) as Record<string, string>;
/** Drop a cut-out in src/assets/ingredients named after the note (pink-pepper.webp) and it appears here. */
const ingredientImage = (note: string) => {
  const slug = note.toLowerCase().replace(/[^a-z]+/g, "-");
  return Object.entries(files).find(([p]) => p.endsWith(`/${slug}.webp`))?.[1];
};

const spots = [
  "left-[4%] top-[14%]", "right-[4%] top-[20%]", "left-[1%] top-[44%]",
  "right-[1%] top-[50%]", "left-[6%] top-[74%]", "right-[6%] top-[79%]",
];

/** The bottle in the centre with what it smells of placed around it. */
const ProductStage = ({ perfume, size, notes }: { perfume: Perfume; size: BottleSize; notes: string[] }) => {
  const bespoke = getBespokeImage(perfume.id);
  if (bespoke) return <img src={bespoke} alt={`Scent Studio oil inspired by ${perfume.name}`} {...{ fetchpriority: "high" }} className="h-full w-full object-cover" />;
  return (
    <div className="studio-set relative h-full w-full overflow-hidden" style={{ "--set-tint": familyTint[getScentFamily(perfume)] } as React.CSSProperties}>
      <img
        key={size}
        src={getBottle(perfume.gender, size)}
        alt={`Scent Studio ${size} oil inspired by ${perfume.name}`}
        {...{ fetchpriority: "high" }}
        className="ps-bottle bottle-shadow absolute bottom-[9%] left-1/2 w-auto -translate-x-1/2"
        style={{ height: size === "100ml" ? "80%" : size === "50ml" ? "70%" : "62%" }}
      />
      <ul aria-label="What it smells of">
        {notes.slice(0, spots.length).map((n, i) => {
          const img = ingredientImage(n);
          return (
            <li key={n} className={cn("ps-note absolute flex w-[27%] flex-col items-center text-center", spots[i])}>
              {img && <img src={img} alt="" className="mb-1 w-full max-w-[120px] object-contain" />}
              <span className="font-display text-lg italic leading-tight text-gold-light md:text-xl">{n}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
export default ProductStage;
