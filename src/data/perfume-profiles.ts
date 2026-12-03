// Real scent profiles, one per product, replacing the placeholder notes/descriptions in
// mens-perfumes.ts / womens-perfumes.ts (147 products shared 3 descriptions and 3 note sets).
// Notes are the designer fragrance's commonly published pyramid (simplified), because that
// is what each Scent Studio oil is inspired by. Descriptions are original copy.
// Products without an entry show a short neutral line and no notes until one is added.
// The weekly blog agent adds more entries each week (docs/seo/WEEKLY-POST.md); Bashier can
// correct any of them.
export interface PerfumeProfile {
  notes: { top: string[]; middle: string[]; base: string[] };
  description: string;
}

export const PERFUME_PROFILES: Record<string, PerfumeProfile> = {
  sauvage: {
    notes: { top: ["Bergamot", "Pepper"], middle: ["Lavender", "Sichuan Pepper", "Geranium"], base: ["Ambroxan", "Cedar", "Labdanum"] },
    description:
      "Fresh, peppery and clean, with juicy bergamot up front and a smooth ambery-woody drydown. The everyday crowd-pleaser most men already know, here as a long-lasting oil.",
  },
  aventus: {
    notes: { top: ["Pineapple", "Blackcurrant", "Bergamot", "Apple"], middle: ["Birch", "Patchouli", "Jasmine"], base: ["Musk", "Oakmoss", "Ambergris", "Vanilla"] },
    description:
      "Smoky pineapple and blackcurrant over birch and musk: the confident, fruity-woody scent that made Aventus a modern icon. Bold enough for evenings, polished enough for the office.",
  },
  "bleu-de-chanel": {
    notes: { top: ["Grapefruit", "Lemon", "Mint", "Pink Pepper"], middle: ["Ginger", "Nutmeg", "Jasmine"], base: ["Incense", "Vetiver", "Cedar", "Sandalwood"] },
    description:
      "Bright citrus and mint settling into incense, cedar and sandalwood. Understated and versatile, it moves easily from a work day to a dinner out.",
  },
  "one-million": {
    notes: { top: ["Blood Mandarin", "Grapefruit", "Mint"], middle: ["Cinnamon", "Rose", "Spices"], base: ["Leather", "Amber", "Woods", "Patchouli"] },
    description:
      "Spiced, warm and unapologetic: cinnamon and leather wrapped in sweet amber. A night-out scent that gets noticed and lingers well into the evening.",
  },
  invictus: {
    notes: { top: ["Grapefruit", "Marine Notes", "Mandarin"], middle: ["Bay Leaf", "Jasmine"], base: ["Ambergris", "Guaiac Wood", "Oakmoss", "Patchouli"] },
    description:
      "A sporty marine freshness with zesty grapefruit and a salty ambergris base. Energetic and clean, made for warm days and the gym bag.",
  },
  "eros-male": {
    notes: { top: ["Mint", "Green Apple", "Lemon"], middle: ["Tonka Bean", "Ambroxan", "Geranium"], base: ["Vanilla", "Vetiver", "Oakmoss", "Cedar"] },
    description:
      "Cool mint and green apple melting into sweet vanilla and tonka. Seductive and loud in the best way, a favourite for parties and date nights.",
  },
  "dylan-blue": {
    notes: { top: ["Bergamot", "Grapefruit", "Fig Leaf", "Aquatic Notes"], middle: ["Violet Leaf", "Papyrus", "Black Pepper", "Ambroxan"], base: ["Mineral Musk", "Tonka Bean", "Saffron", "Incense"] },
    description:
      "Aquatic citrus with a peppery, mineral backbone. Fresh but grown-up, an easy signature scent for a South African summer.",
  },
  "cool-water": {
    notes: { top: ["Sea Notes", "Lavender", "Mint", "Rosemary"], middle: ["Sandalwood", "Neroli", "Jasmine", "Geranium"], base: ["Musk", "Tobacco", "Amber", "Cedar"] },
    description:
      "The original aquatic: sea air, lavender and mint over soft musk and woods. Clean, classic and effortless in the heat.",
  },
  "le-male": {
    notes: { top: ["Lavender", "Mint", "Cardamom", "Bergamot"], middle: ["Cinnamon", "Orange Blossom", "Cumin"], base: ["Vanilla", "Tonka Bean", "Sandalwood", "Amber"] },
    description:
      "Barbershop lavender and mint turning warm and creamy with vanilla and tonka. Comforting and instantly recognisable, especially in cooler months.",
  },
  "light-blue": {
    notes: { top: ["Mandarin", "Grapefruit", "Bergamot", "Juniper"], middle: ["Pepper", "Rosemary", "Rosewood"], base: ["Musk", "Incense", "Oakmoss"] },
    description:
      "A Mediterranean-style citrus fresh with a hint of rosemary and pepper. Light, sunny and easy to wear every day.",
  },
  "baccarat-rouge-540": {
    notes: { top: ["Saffron", "Jasmine"], middle: ["Amberwood", "Ambergris"], base: ["Fir Resin", "Cedar"] },
    description:
      "Airy saffron and jasmine over a glowing amber-woody base with a sweet, almost burnt-sugar trail. The cult scent people stop you to ask about.",
  },
  "tobacco-vanille": {
    notes: { top: ["Tobacco Leaf", "Spices"], middle: ["Vanilla", "Cacao", "Tonka Bean", "Tobacco Blossom"], base: ["Dried Fruits", "Woods"] },
    description:
      "Rich pipe tobacco, vanilla and cocoa with a dried-fruit sweetness. Warm, opulent and made for winter evenings.",
  },
  "oud-wood": {
    notes: { top: ["Rosewood", "Cardamom", "Chinese Pepper"], middle: ["Oud", "Sandalwood", "Vetiver"], base: ["Tonka Bean", "Vanilla", "Amber"] },
    description:
      "A smooth, polished oud softened by sandalwood, cardamom and a touch of vanilla. Luxurious without being heavy, a good first oud.",
  },
  "stronger-with-you": {
    notes: { top: ["Cardamom", "Pink Pepper", "Violet Leaf"], middle: ["Sage"], base: ["Chestnut", "Vanilla", "Amberwood"] },
    description:
      "Spiced cardamom and sage over sweet roasted chestnut and vanilla. Cosy and charming, a favourite for cooler nights.",
  },
  "black-opium": {
    notes: { top: ["Pear", "Pink Pepper", "Orange Blossom"], middle: ["Coffee", "Jasmine", "Bitter Almond", "Licorice"], base: ["Vanilla", "Patchouli", "Cedar", "Cashmere Wood"] },
    description:
      "Black coffee and white flowers over a sweet vanilla base. Addictive and night-ready, one of the most loved women's scents of the last decade.",
  },
  "good-girl": {
    notes: { top: ["Almond", "Coffee", "Bergamot", "Lemon"], middle: ["Tuberose", "Jasmine Sambac", "Orange Blossom", "Rose"], base: ["Tonka Bean", "Cacao", "Vanilla", "Praline", "Sandalwood"] },
    description:
      "Bright tuberose and jasmine with a dark side of cocoa, tonka and roasted almond. Glamorous and a little daring.",
  },
  "la-vie-est-belle": {
    notes: { top: ["Blackcurrant", "Pear"], middle: ["Iris", "Jasmine", "Orange Blossom"], base: ["Praline", "Vanilla", "Patchouli", "Tonka Bean"] },
    description:
      "Sweet praline and vanilla lifted by iris and juicy pear. Joyful and cosy, a gourmand that feels like a warm hug.",
  },
  "coco-mademoiselle": {
    notes: { top: ["Orange", "Mandarin", "Bergamot"], middle: ["Rose", "Jasmine", "Mimosa"], base: ["Patchouli", "Vetiver", "Vanilla", "White Musk"] },
    description:
      "Sparkling orange and rose over a modern patchouli base. Elegant and fresh at the same time, it suits both office and evening.",
  },
  "chanel-no-5": {
    notes: { top: ["Aldehydes", "Ylang-Ylang", "Neroli", "Bergamot"], middle: ["Iris", "Jasmine", "Rose", "Lily of the Valley"], base: ["Sandalwood", "Vanilla", "Vetiver", "Amber"] },
    description:
      "The timeless powdery floral: sparkling aldehydes, rose and jasmine on soft sandalwood and vanilla. Classic, refined and quietly confident.",
  },
  jadore: {
    notes: { top: ["Pear", "Melon", "Peach", "Mandarin"], middle: ["Jasmine", "Lily of the Valley", "Tuberose", "Rose"], base: ["Musk", "Vanilla", "Blackberry", "Cedar"] },
    description:
      "A luminous bouquet of jasmine, tuberose and rose over soft fruit. Feminine and radiant, a wedding and special-occasion favourite.",
  },
  "flower-bomb": {
    notes: { top: ["Tea", "Bergamot", "Osmanthus"], middle: ["Jasmine Sambac", "Orange Blossom", "Freesia", "Rose", "Orchid"], base: ["Patchouli", "Musk"] },
    description:
      "An explosion of sweet florals, orchid and rose over patchouli. Lush and romantic, with a trail that lasts.",
  },
  angel: {
    notes: { top: ["Cotton Candy", "Coconut", "Melon", "Bergamot"], middle: ["Honey", "Red Berries", "Plum", "Apricot"], base: ["Patchouli", "Chocolate", "Caramel", "Vanilla"] },
    description:
      "The original gourmand: candy floss, chocolate and caramel cut with earthy patchouli. Bold, sweet and unforgettable.",
  },
  alien: {
    notes: { top: ["Jasmine Sambac"], middle: ["Cashmeran"], base: ["White Amber"] },
    description:
      "Radiant jasmine on a warm, woody amber base. Mysterious and long-lasting, a signature scent for evenings.",
  },
  "lady-million": {
    notes: { top: ["Raspberry", "Neroli", "Lemon"], middle: ["Gardenia", "Jasmine", "Orange Blossom"], base: ["Honey", "Patchouli", "Amber"] },
    description:
      "Juicy raspberry and white flowers over golden honey and patchouli. Playful glamour for nights out.",
  },
  "light-blue-femme": {
    notes: { top: ["Lemon", "Apple", "Cedar", "Bellflower"], middle: ["Bamboo", "Jasmine", "White Rose"], base: ["Cedar", "Musk", "Amber"] },
    description:
      "Crisp Sicilian lemon and green apple with soft white flowers. Breezy and clean, the classic summer scent.",
  },
  "yara-pink": {
    notes: { top: ["Orchid", "Heliotrope", "Tangerine"], middle: ["Gourmand Accord", "Tropical Fruits"], base: ["Vanilla", "Musk", "Sandalwood"] },
    description:
      "Creamy vanilla and tropical fruit with a soft powdery orchid. Sweet, cosy and very easy to love.",
  },
  "pink-sugar": {
    notes: { top: ["Bergamot", "Fig", "Orange"], middle: ["Licorice", "Cotton Candy", "Strawberry"], base: ["Caramel", "Vanilla", "Musk"] },
    description:
      "Cotton candy, caramel and a hint of licorice. Fun and sugary, a playful scent for younger wearers and gourmand lovers.",
  },
  "narciso-for-her": {
    notes: { top: ["Osmanthus", "Orange Blossom", "Bergamot"], middle: ["Musk", "Amber"], base: ["Vanilla", "Vetiver", "Patchouli"] },
    description:
      "A soft, skin-like musk wrapped in osmanthus and orange blossom. Intimate and sensual, it sits close and lasts.",
  },
  scandal: {
    notes: { top: ["Blood Orange", "Mandarin"], middle: ["Honey", "Gardenia", "Orange Blossom", "Jasmine"], base: ["Beeswax", "Caramel", "Patchouli", "Licorice"] },
    description:
      "Rich honey and gardenia over beeswax and patchouli. Sweet, sensual and confident.",
  },
  olympea: {
    notes: { top: ["Water Jasmine", "Green Mandarin", "Ginger Flower"], middle: ["Salt", "Vanilla"], base: ["Cashmere Wood", "Ambergris", "Sandalwood"] },
    description:
      "Salty vanilla with jasmine and soft woods. Warm, skin-like and quietly seductive.",
  },
  "ck-one": {
    notes: { top: ["Lemon", "Bergamot", "Pineapple", "Papaya", "Cardamom"], middle: ["Green Tea", "Violet", "Rose", "Nutmeg", "Jasmine"], base: ["Musk", "Amber", "Cedar", "Oakmoss"] },
    description:
      "Light citrus and green tea over clean musk. The fresh, shareable unisex classic for everyday wear.",
  },
};

export const getProfile = (id: string): PerfumeProfile | undefined => PERFUME_PROFILES[id];
