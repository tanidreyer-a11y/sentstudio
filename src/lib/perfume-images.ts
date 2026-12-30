import type { Perfume } from "@/data/perfumes";
import { getProfile } from "@/data/perfume-profiles";
import men100 from "@/assets/bottles/men-100.webp";
import men50 from "@/assets/bottles/men-50.webp";
import men30 from "@/assets/bottles/men-30.webp";
import women100 from "@/assets/bottles/women-100.webp";
import women50 from "@/assets/bottles/women-50.webp";
import women30 from "@/assets/bottles/women-30.webp";
import men50sm from "@/assets/bottles/men-50-sm.webp";
import women50sm from "@/assets/bottles/women-50-sm.webp";
import men100sm from "@/assets/bottles/men-100-sm.webp";
import women100sm from "@/assets/bottles/women-100-sm.webp";
import sceneWatch from "@/assets/editorial/hand-gold-watch.webp";
import sceneShelf from "@/assets/editorial/bookshelf.webp";
import sceneFlat from "@/assets/editorial/black-flatlay.webp";
import sceneCitrus from "@/assets/editorial/citrus-dark.webp";
import sceneNeck from "@/assets/editorial/gold-necklace.webp";
import sceneMarble from "@/assets/editorial/marble-flatlay.webp";
import scenePear from "@/assets/editorial/pear-coffee.webp";
import sceneCap from "@/assets/editorial/rose-gold-cap.webp";
import muskyScene1 from "@/assets/musky-scene-1.jpg";
import muskyScene2 from "@/assets/musky-scene-2.jpg";
import muskyScene3 from "@/assets/musky-scene-3.jpg";
import muskyScene4 from "@/assets/musky-scene-4.jpg";

export type BottleSize = "30ml" | "50ml" | "100ml";
type Gender = "men" | "women";

/** Real Scent Studio bottles (Bashier's photos, cut out). Men: black cap. Women: gold cap. */
const bottles: Record<Gender, Record<BottleSize, string>> = {
  men: { "30ml": men30, "50ml": men50, "100ml": men100 },
  women: { "30ml": women30, "50ml": women50, "100ml": women100 },
};
const bottlesSmall: Record<Gender, Partial<Record<BottleSize, string>>> = {
  men: { "50ml": men50sm, "100ml": men100sm },
  women: { "50ml": women50sm, "100ml": women100sm },
};

export const getBottle = (gender: Gender, size: BottleSize = "50ml") => bottles[gender][size];
export const getBottleSmall = (gender: Gender, size: BottleSize = "50ml") => bottlesSmall[gender][size] ?? bottles[gender][size];

/** Bespoke photos dropped into src/assets/products/<product-id>.(jpg|jpeg|png|webp) win over the studio bottle. */
const bespoke: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" }) as Record<string, string>,
  ).map(([path, url]) => [path.split("/").pop()!.replace(/\.(jpe?g|png|webp)$/i, ""), url]),
);

export const getBespokeImage = (id: string): string | undefined => bespoke[id];

/** Scent family from the real notes, so every studio shot is lit for what is in the bottle. */
export type ScentFamily = "citrus" | "aquatic" | "floral" | "gourmand" | "woody" | "spiced" | "fresh";

const familyWords: Array<[ScentFamily, RegExp]> = [
  ["gourmand", /vanilla|praline|caramel|honey|coffee|cacao|chocolate|tonka|almond|sugar|candy|marshmallow/i],
  ["woody", /oud|agarwood|sandalwood|vetiver|cedar|guaiac|birch|tobacco|leather|patchouli|oakmoss/i],
  ["spiced", /cinnamon|pepper|saffron|cardamom|nutmeg|clove|ginger|incense|spice/i],
  ["aquatic", /marine|sea|aquatic|water|ozonic|salt/i],
  ["floral", /rose|jasmine|tuberose|iris|peony|gardenia|lily|orange blossom|ylang|violet|neroli|osmanthus|magnolia/i],
  ["citrus", /bergamot|lemon|lime|grapefruit|mandarin|orange|yuzu|citrus/i],
];

export const getScentFamily = (perfume: Pick<Perfume, "id" | "category">): ScentFamily => {
  const profile = getProfile(perfume.id);
  if (!profile) return perfume.category === "Fresh" ? "fresh" : perfume.category === "Sweet" ? "gourmand" : "woody";
  // Heart and base decide the character; the top notes only break a tie.
  const heartBase = [...profile.notes.middle, ...profile.notes.base].join(" ");
  const top = profile.notes.top.join(" ");
  for (const [family, re] of familyWords) if (re.test(heartBase)) return family;
  for (const [family, re] of familyWords) if (re.test(top)) return family;
  return "fresh";
};

/** HSL (no hsl()) for the key light behind the bottle */
export const familyTint: Record<ScentFamily, string> = {
  // No oranges or dark yellows: at low light those turn brown
  citrus: "68 26% 46%",
  aquatic: "208 34% 46%",
  floral: "346 44% 44%",
  gourmand: "318 24% 40%",
  woody: "156 14% 38%",
  spiced: "358 52% 40%",
  fresh: "174 20% 44%",
};

export const familyLabel: Record<ScentFamily, string> = {
  citrus: "Citrus",
  aquatic: "Aquatic",
  floral: "Floral",
  gourmand: "Warm & sweet",
  woody: "Woody",
  spiced: "Spiced",
  fresh: "Fresh",
};

/** The four shop categories. */
export type ShopCategory = "luxury" | "musky" | "fresh" | "sweet";
export const shopCategories: ShopCategory[] = ["luxury", "musky", "fresh", "sweet"];
export const categoryLabel: Record<ShopCategory, string> = { luxury: "Luxury", musky: "Musky", fresh: "Fresh", sweet: "Sweet" };
export const categoryTint: Record<ShopCategory, string> = { luxury: "240 5% 42%", musky: "220 8% 36%", fresh: "200 22% 46%", sweet: "336 26% 42%" };

/** No oil is tagged Musky in the data, so a Luxury oil whose real base notes hold musk is shown as Musky. */
export const getCategory = (perfume: Pick<Perfume, "id" | "category">): ShopCategory => {
  if (perfume.category === "Luxury") {
    const base = getProfile(perfume.id)?.notes.base.join(" ") ?? "";
    return perfume.id === "narciso-for-her" || /musk|ambergris|ambroxan/i.test(base) ? "musky" : "luxury";
  }
  return perfume.category.toLowerCase() as ShopCategory;
};

/** Kept for older callers: returns the bespoke photo if any, otherwise the product's bottle. */
export const getPerfumeImage = (gender: Gender, _category?: string, id?: string): string =>
  (id && bespoke[id]) || bottles[gender]["50ml"];

export const menMuskyScenes = [muskyScene1, muskyScene2, muskyScene3, muskyScene4];
export const getMenMuskyScene = (index: number): string => menMuskyScenes[index % menMuskyScenes.length];

/** Lifestyle photo shown on hover, matched to cap colour and scent family. */
const scenes: Record<Gender, Partial<Record<ScentFamily, string>> & { other: string }> = {
  men: { citrus: sceneCitrus, fresh: sceneCitrus, woody: sceneShelf, spiced: sceneFlat, other: sceneWatch },
  women: { floral: sceneCap, gourmand: scenePear, woody: sceneMarble, other: sceneNeck },
};
export const getScene = (perfume: Pick<Perfume, "id" | "category" | "gender">): string =>
  scenes[perfume.gender][getScentFamily(perfume)] ?? scenes[perfume.gender].other;
