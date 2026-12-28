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
  "bad-boy": {
    notes: { top: ["Bergamot", "Pink Pepper", "White Pepper"], middle: ["Sage", "Cedarwood"], base: ["Tonka Bean", "Cocoa"] },
    description:
      "Peppery bergamot over sage and cedar, finishing in a warm cocoa and tonka drydown. A confident evening scent with a slightly sweet edge.",
  },
  "boss-bottled": {
    notes: { top: ["Apple", "Citrus"], middle: ["Geranium", "Cinnamon", "Cloves"], base: ["Sandalwood", "Vetiver", "Cedarwood"] },
    description:
      "Crisp apple and a touch of cinnamon settling into soft woods. Clean, familiar and easy to wear to the office or a weekend lunch.",
  },
  explorer: {
    notes: { top: ["Bergamot", "Sage", "Pink Pepper"], middle: ["Vetiver", "Leather"], base: ["Patchouli", "Ambroxan", "Cacao"] },
    description:
      "Fresh bergamot and sage opening onto vetiver, leather and a smooth woody base. Rugged but polished, a good all-round pick for days outdoors and evenings out.",
  },
  legend: {
    notes: { top: ["Bergamot", "Lavender", "Pineapple Leaf"], middle: ["Geranium", "Apple", "Rose"], base: ["Sandalwood", "Tonka Bean"] },
    description:
      "Fresh lavender and bergamot with a hint of apple, drying down to soft sandalwood and tonka. Clean and approachable, an easy everyday scent.",
  },
  "terre-d-hermes": {
    notes: { top: ["Orange", "Grapefruit"], middle: ["Pepper", "Pelargonium", "Flint"], base: ["Patchouli", "Vetiver", "Cedar", "Benzoin"] },
    description:
      "Zesty orange and grapefruit over a dry, mineral, earthy base of vetiver and cedar. A grown-up woody scent that suits the office and cooler evenings.",
  },
  phantom: {
    notes: { top: ["Lemon", "Lavender"], middle: ["Apple", "Patchouli"], base: ["Vanilla", "Vetiver"] },
    description:
      "Bright lemon and lavender over a warm vanilla and vetiver base. Modern and slightly sweet, made for nights out and cooler weather.",
  },
  fahrenheit: {
    notes: { top: ["Mandarin"], middle: ["Violet"], base: ["Leather", "Cedar", "Patchouli"] },
    description:
      "Citrus and violet over a smooth leather and wood base. A distinctive, grown-up scent that stands out from the usual fresh crowd.",
  },
  "drakkar-noir": {
    notes: { top: ["Lavender", "Lemon", "Bergamot", "Mint"], middle: ["Juniper", "Coriander", "Cinnamon"], base: ["Oakmoss", "Patchouli", "Cedar", "Vetiver"] },
    description:
      "A 1980s classic: sharp lavender and citrus over spicy, mossy woods. Bold and nostalgic, best in small doses.",
  },
  "be-delicious": {
    notes: { top: ["Grapefruit", "Cucumber", "Magnolia"], middle: ["Green Apple", "Tuberose", "Rose", "Violet"], base: ["White Woods", "Amber"] },
    description:
      "Crisp green apple and grapefruit over soft white florals. Juicy, clean and cheerful, an easy daytime scent for work and weekends.",
  },
  "hypnotic-poison": {
    notes: { top: ["Bitter Almond", "Coconut", "Apricot", "Plum"], middle: ["Jasmine", "Tuberose", "Lily of the Valley", "Rose"], base: ["Vanilla", "Sandalwood", "Musk"] },
    description:
      "Creamy almond and vanilla wrapped around white flowers. Warm, sweet and a little mysterious, best saved for evenings and cooler weather.",
  },
  "love-story": {
    notes: { top: ["Neroli", "Orange Blossom"], middle: ["Jasmine", "Stephanotis"], base: ["Cedar", "White Musk"] },
    description:
      "A clean bouquet of orange blossom and jasmine over soft cedar and musk. Light, romantic and gentle enough for every day.",
  },
  "my-way": {
    notes: { top: ["Bergamot", "Orange Blossom"], middle: ["Tuberose", "Jasmine"], base: ["Vanilla", "White Musk", "Cedar"] },
    description:
      "Bright orange blossom and creamy tuberose resting on vanilla and soft woods. Radiant and feminine, a good pick for dinners and special occasions.",
  },
  happy: {
    notes: { top: ["Grapefruit", "Mandarin", "Bergamot"], middle: ["Orchid", "Floral Notes"], base: ["Mimosa", "Woods"] },
    description:
      "Sparkling citrus over light florals. Fresh, upbeat and uncomplicated, made for warm days and the morning commute.",
  },
  "issey-l-eau-d": {
    notes: { top: ["Lotus", "Rose"], middle: ["Lily", "Freesia"], base: ["Woody Musk"] },
    description:
      "A watery floral built on lotus and lily. Clean, airy and calm, an easy choice when you want something soft and fresh.",
  },
  "tommy-girl": {
    notes: { top: ["Blackcurrant", "Mandarin", "Apple Blossom"], middle: ["Honeysuckle", "Lily", "Violet", "Rose"], base: ["Magnolia", "Sandalwood", "Cedar"] },
    description:
      "Bright citrus and blackcurrant over a light floral heart. Fresh, youthful and casual, a 90s favourite for everyday wear.",
  },
  pleasures: {
    notes: { top: ["White Lily", "Violet Leaves"], middle: ["White Peony", "Pink Rose", "Jasmine", "Lilac"], base: ["Sandalwood", "Patchouli"] },
    description:
      "A soft garden of lily, peony and rose with a gentle woody base. Fresh, floral and easygoing, one for spring days and the office.",
  },
  "vanille-fatale": {
    notes: { top: ["Coriander", "Saffron"], middle: ["Coffee", "Frangipani", "Roasted Barley"], base: ["Madagascar Vanilla", "Tobacco", "Suede", "Mahogany"] },
    description:
      "Dark, boozy vanilla with coffee and a hint of suede and tobacco. Rich and sweet without being sugary, it suits cool evenings and dinners for two.",
  },
  "bitter-peach": {
    notes: { top: ["Peach", "Blood Orange", "Cardamom"], middle: ["Heliotrope", "Rum", "Cognac", "Jasmine"], base: ["Sandalwood", "Vanilla", "Tonka Bean", "Patchouli"] },
    description:
      "Juicy peach and blood orange over a warm, boozy heart of rum and cognac. Fruity, sweet and a little spicy, it is a confident choice for date nights.",
  },
  "eros-pour-femme": {
    notes: { top: ["Lemon", "Bergamot", "Pomegranate"], middle: ["Jasmine", "Peony", "Lemon Blossom"], base: ["Sandalwood", "Musk", "Ambroxan"] },
    description:
      "Bright citrus and pomegranate over white florals, settling into soft musk and sandalwood. Fresh, feminine and polished, an easy pick for the office or lunch.",
  },
  "sauvage-elixir": {
    notes: { top: ["Grapefruit", "Cinnamon", "Nutmeg", "Cardamom"], middle: ["Lavender"], base: ["Sandalwood", "Patchouli", "Vetiver", "Amber Wood"] },
    description:
      "A warmer, spicier take on the fresh Sauvage style: grapefruit and spice over a lavender heart and a deep woody base. Made for evenings and cooler weather.",
  },
  "one-million-elixir": {
    notes: { top: ["Apple", "Davana"], middle: ["Damask Rose", "Osmanthus", "Cedar"], base: ["Vanilla", "Tonka Bean", "Patchouli"] },
    description:
      "Sweet apple and rose over a creamy vanilla and tonka base. Rich, warm and noticeable, one for nights out and special dinners.",
  },
  "black-xs": {
    notes: { top: ["Lemon", "Kalamansi"], middle: ["Cinnamon", "Praline", "Cardamom"], base: ["Black Amber", "Patchouli", "Ebony Wood"] },
    description:
      "Zesty lemon on top of cinnamon and sweet praline, resting on amber and patchouli. Playful, warm and a little edgy, a good pick for a night out.",
  },
  "y-man": {
    notes: { top: ["Bergamot", "Ginger", "Apple"], middle: ["Sage", "Geranium"], base: ["Vetiver", "Olibanum", "Woods"] },
    description:
      "Crisp apple and ginger over sage and geranium, with a clean woody base. Fresh, modern and easy to wear from the office to dinner.",
  },
  "212-vip-man": {
    notes: { top: ["Lime", "Mint"], middle: ["Ginger", "Vodka Accord"], base: ["Kingwood", "Tonka Bean"] },
    description:
      "Cool lime and mint with a spicy ginger heart and a sweet tonka base. Fresh, social and upbeat, built for parties and weekends out.",
  },
  beautiful: {
    notes: { top: ["Rose", "Mandarin", "Lily"], middle: ["Orange Flower", "Muguet", "Jasmine", "Ylang-Ylang"], base: ["Sandalwood", "Vetiver", "Amber"] },
    description:
      "A full white-floral bouquet of rose, lily and lily of the valley over soft sandalwood. Classic, feminine and polished, a good fit for weddings and special lunches.",
  },
  "dylan-purple": {
    notes: { top: ["Pear", "Bergamot", "Bitter Orange"], middle: ["Freesia", "Rose"], base: ["Cedarwood", "Musk"] },
    description:
      "Juicy pear and bright citrus over purple freesia, settling into creamy woods and musk. Fruity and modern, easy to wear from the office to a night out.",
  },
  "spice-bomb": {
    notes: { top: ["Pink Pepper", "Bergamot", "Grapefruit"], middle: ["Cinnamon", "Saffron"], base: ["Tobacco", "Leather", "Vetiver"] },
    description:
      "Peppery citrus into warm cinnamon and saffron, finished with tobacco and leather. Spicy and confident, best for cooler evenings and nights out.",
  },
  "scandal-for-men": {
    notes: { top: ["Clary Sage", "Mandarin"], middle: ["Caramel", "Tonka Bean"], base: ["Vetiver"] },
    description:
      "Herbal clary sage over sweet caramel and tonka, grounded by vetiver. Warm, a little gourmand and made to be noticed on a night out.",
  },
  kouros: {
    notes: { top: ["Coriander", "Bergamot", "Artemisia"], middle: ["Clove", "Patchouli", "Jasmine"], base: ["Leather", "Oakmoss", "Vanilla"] },
    description:
      "A bold, old-school fougere of herbs, clove and leather over mossy woods. Classic and distinctive, for men who like a scent with a past.",
  },
  coco: {
    notes: { top: ["Mandarin"], middle: ["Jasmine", "Ylang-Ylang", "Orange Blossom"], base: ["Patchouli", "Tonka Bean", "Benzoin"] },
    description:
      "Bright mandarin over rich jasmine and orange blossom, resting on warm patchouli and benzoin. Elegant, ambery and glamorous, made for evenings out.",
  },
  "red-door": {
    notes: { top: ["Lily of the Valley", "Freesia", "Violet"], middle: ["Rose", "Orange Flower", "Jasmine", "Ylang-Ylang"], base: ["Honey", "Oakmoss", "Sandalwood"] },
    description:
      "A lush floral of rose, jasmine and orange flower with a honeyed, mossy base. Classic and feminine, a fit for dressed-up occasions.",
  },
  "white-linen": {
    notes: { top: ["Damask Rose", "Jasmine", "Muguet"], middle: ["Violet", "Orris"], base: ["Vetiver", "Moss", "Amber"] },
    description:
      "Soft, powdery florals over a clean mossy base. Light, crisp and tidy, an easy daytime scent for work and weekends.",
  },
};

export const getProfile = (id: string): PerfumeProfile | undefined => PERFUME_PROFILES[id];
