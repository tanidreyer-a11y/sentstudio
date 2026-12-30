import { perfumes, type Perfume } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import { getScentFamily, type ScentFamily } from "@/lib/perfume-images";

export type Occasion = "everyday" | "office" | "date" | "special";
export type Strength = "soft" | "noticed";

/** Families that suit each moment, best first. Plain perfumery rules of thumb, not marketing. */
const occasionFit: Record<Occasion, ScentFamily[]> = {
  everyday: ["fresh", "citrus", "aquatic", "floral"],
  office: ["citrus", "fresh", "woody", "floral"],
  date: ["gourmand", "spiced", "floral", "woody"],
  special: ["woody", "spiced", "gourmand", "floral"],
};

const strongFamilies: ScentFamily[] = ["woody", "spiced", "gourmand"];

/**
 * Ranks the shop for one person: only products with a real note pyramid, scored on family first,
 * then the occasion, then how strong they want it. Returns up to three, never the same product twice.
 */
export const matchScents = (opts: {
  gender: "men" | "women";
  families: ScentFamily[];
  occasion: Occasion;
  strength: Strength;
}): Perfume[] => {
  const pool = perfumes.filter((p) => p.gender === opts.gender && getProfile(p.id));
  const scored = pool.map((p) => {
    const family = getScentFamily(p);
    let score = 0;
    const famRank = opts.families.indexOf(family);
    if (famRank >= 0) score += 10 - famRank * 2;
    const occRank = occasionFit[opts.occasion].indexOf(family);
    if (occRank >= 0) score += 4 - occRank;
    const strong = strongFamilies.includes(family);
    if ((opts.strength === "noticed") === strong) score += 3;
    return { p, score };
  });
  scored.sort((a, b) => b.score - a.score || a.p.name.localeCompare(b.p.name));
  // Keep variety: no more than two from one family in the top three
  const picks: Perfume[] = [];
  const famCount: Partial<Record<ScentFamily, number>> = {};
  for (const { p } of scored) {
    const f = getScentFamily(p);
    if ((famCount[f] ?? 0) >= 2) continue;
    picks.push(p);
    famCount[f] = (famCount[f] ?? 0) + 1;
    if (picks.length === 3) break;
  }
  return picks;
};
