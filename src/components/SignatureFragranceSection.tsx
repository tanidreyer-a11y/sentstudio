import { useMemo, useState } from "react";
import { Search, ShoppingCart, Check, X } from "lucide-react";
import CraftStory from "@/components/home/CraftStory";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { perfumes } from "@/data/perfumes";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { categoryLabel, getCategory, shopCategories, type ShopCategory } from "@/lib/perfume-images";

type BottleSize = "30ml" | "50ml" | "100ml";

const blendLimits: Record<BottleSize, { maxFragrances: number; minOil: number; maxOil: number; price: number }> = {
  "30ml": { maxFragrances: 2, minOil: 10, maxOil: 20, price: 180 },
  "50ml": { maxFragrances: 3, minOil: 10, maxOil: 40, price: 250 },
  "100ml": { maxFragrances: 3, minOil: 10, maxOil: 40, price: 490 },
};

const packages: Array<{ size: BottleSize }> = [{ size: "30ml" }, { size: "50ml" }, { size: "100ml" }];

type GenderFilter = "all" | "men" | "women";
type CategoryFilter = "all" | ShopCategory;

const SignatureFragranceSection = () => {
  const [selectedSize, setSelectedSize] = useState<BottleSize>("50ml");
  const [selectedFragrances, setSelectedFragrances] = useState<string[]>([]);
  const [oilConcentration, setOilConcentration] = useState(20);
  const [searchQuery, setSearchQuery] = useState("");
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const fragranceLibrary = useMemo(() => {
    let filtered = perfumes;
    if (genderFilter !== "all") filtered = filtered.filter((p) => p.gender === genderFilter);
    if (categoryFilter !== "all") filtered = filtered.filter((p) => getCategory(p) === categoryFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.notes.top.some((n) => n.toLowerCase().includes(q)) ||
          p.notes.middle.some((n) => n.toLowerCase().includes(q)) ||
          p.notes.base.some((n) => n.toLowerCase().includes(q))
      );
    }
    // Deduplicate by name and sort
    const unique = [...new Map(filtered.map((p) => [p.name, p])).values()];
    return unique.sort((a, b) => a.name.localeCompare(b.name));
  }, [searchQuery, genderFilter, categoryFilter]);

  const limits = blendLimits[selectedSize];

  const handleSizeSelect = (size: BottleSize) => {
    const newLimits = blendLimits[size];
    setSelectedSize(size);
    setSelectedFragrances((prev) => prev.slice(0, newLimits.maxFragrances));
    setOilConcentration((prev) => Math.min(Math.max(prev, newLimits.minOil), newLimits.maxOil));
  };

  const toggleFragrance = (name: string) => {
    setSelectedFragrances((prev) => {
      if (prev.includes(name)) return prev.filter((item) => item !== name);
      if (prev.length >= limits.maxFragrances) return prev;
      return [...prev, name];
    });
  };

  const handleAddToCart = () => {
    if (selectedFragrances.length === 0) {
      toast({ title: "Select Fragrances", description: "Please select at least one fragrance for your blend.", variant: "destructive" });
      return;
    }

    const blendName = `Custom Blend (${selectedFragrances.join(" + ")})`;
    addToCart({
      perfumeId: `custom-blend-${Date.now()}`,
      name: blendName,
      size: selectedSize,
      price: limits.price,
      gender: "women", // neutral default
      customBlend: {
        fragrances: selectedFragrances,
        oilConcentration,
      },
    });

    toast({ title: "Added to Cart", description: `Your ${selectedSize} signature blend has been added.` });
    setSelectedFragrances([]);
    setOilConcentration(limits.minOil + Math.round((limits.maxOil - limits.minOil) / 2));
  };

  const genderOptions: { value: GenderFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "men", label: "For Him" },
    { value: "women", label: "For Her" },
  ];

  const categoryOptions: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "Any scent" },
    ...shopCategories.map((c) => ({ value: c, label: categoryLabel[c] })),
  ];

  return (
    <section id="signature" className="relative scroll-mt-24 overflow-hidden bg-background px-0 pb-24 pt-28 md:pb-36 md:pt-32">
      <div className="relative mx-auto max-w-[1500px] space-y-12 px-5 md:space-y-16 md:px-10">
        <CraftStory />

        <div id="blend-builder" className="scroll-mt-24">
          <h2 className="type-title mb-8 text-foreground">Build your <span className="gold-text italic">blend</span></h2>
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <div className="space-y-12">
              <fieldset>
                <legend className="mb-4 font-display text-2xl text-foreground">1. Choose your bottle</legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {packages.map((pkg) => {
                    const on = selectedSize === pkg.size;
                    return (
                      <button key={pkg.size} type="button" aria-pressed={on} onClick={() => handleSizeSelect(pkg.size)}
                        className={`flex items-start justify-between gap-4 border p-5 text-left transition-[border-color,background-color,transform] duration-200 active:scale-[0.98] sm:flex-col ${on ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/60"}`}>
                        <span>
                          <span className="block font-display text-4xl leading-none text-foreground">{pkg.size}</span>
                          <span className="mt-3 block text-sm leading-relaxed text-muted-foreground">Up to {blendLimits[pkg.size].maxFragrances} oils, {blendLimits[pkg.size].minOil} to {blendLimits[pkg.size].maxOil}% strength</span>
                        </span>
                        <span className="text-lg text-gold-light">R{blendLimits[pkg.size].price}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

                {/* Step 2 – Fragrance Picker with Search & Filters */}
                <div>
                  <h3 className="mb-4 font-display text-2xl text-foreground">2. Pick your oils</h3>

                  {/* Search input */}
                  <div className="relative mb-2 md:mb-3">
                    <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground sm:h-4 sm:w-4" />
                    <Input
                      aria-label="Search oils"
                      placeholder="Search by name"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-12 pl-10 font-body text-base"
                    />
                  </div>

                  {/* Filter chips */}
                  <div className="mb-2 flex flex-wrap gap-2 md:mb-3">
                    {genderOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setGenderFilter(opt.value)}
                        className={`min-h-11 rounded-full border px-3.5 py-1.5 font-sans text-sm transition-colors md:px-4 md:py-2 ${
                          genderFilter === opt.value
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/60"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                    <span className="self-center px-1 text-sm text-border">|</span>
                    {categoryOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setCategoryFilter(opt.value)}
                        className={`min-h-11 rounded-full border px-3.5 py-1.5 font-sans text-sm transition-colors md:px-4 md:py-2 ${
                          categoryFilter === opt.value
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/60"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Fragrance grid */}
                  <div data-lenis-prevent className="max-h-80 overflow-y-auto rounded-lg border border-border bg-background/60 p-2 sm:p-3">
                    {fragranceLibrary.length === 0 ? (
                      <p className="py-3 text-center font-body text-sm text-muted-foreground sm:text-sm">No fragrances match your search.</p>
                    ) : (
                      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
                      {fragranceLibrary.map((p) => {
                        const selected = selectedFragrances.includes(p.name);
                        const disabled = !selected && selectedFragrances.length >= limits.maxFragrances;
                        return (
                          <button
                            key={p.id}
                            onClick={() => toggleFragrance(p.name)}
                            disabled={disabled}
                            className={`flex w-full min-h-11 items-center justify-between rounded-md border px-3 py-2 text-left font-body text-sm transition-colors sm:text-sm ${
                              selected
                                ? "border-primary bg-primary/15 text-foreground"
                                : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground"
                            } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
                          >
                            <span className="truncate pr-2">{p.name}</span>
                            {selected && <Check className="h-3 w-3 shrink-0 text-primary sm:h-3.5 sm:w-3.5" />}
                          </button>
                        );
                      })}
                      </div>
                    )}
                  </div>
                  <p className="mt-1.5 font-body text-sm text-muted-foreground sm:mt-2 sm:text-sm">
                    Selected {selectedFragrances.length}/{limits.maxFragrances} fragrances.
                  </p>
                </div>

                {/* Step 3 – Oil Concentration */}
                <div>
                  <h3 className="mb-4 font-display text-2xl text-foreground">3. Set the strength</h3>
                  <div className="rounded-lg border border-border bg-background/60 p-3 sm:p-4">
                    <Slider
                      value={[oilConcentration]}
                      min={limits.minOil}
                      max={limits.maxOil}
                      step={1}
                      onValueChange={(values) => setOilConcentration(values[0])}
                    />
                    <div className="mt-2 flex items-center justify-between font-sans text-sm text-muted-foreground sm:mt-3">
                      <span>{limits.minOil}%</span>
                      <span className="text-primary">{oilConcentration}%</span>
                      <span>{limits.maxOil}%</span>
                    </div>
                  </div>
                </div>

            </div>

            {/* Live preview: the vial fills to the chosen strength, split between the chosen oils */}
            <aside className="border border-border bg-card p-6 lg:sticky lg:top-24 lg:self-start" aria-label="Your blend">
              <h3 className="font-display text-2xl text-foreground">Your blend</h3>
              <div className="mt-6 flex gap-6">
                <div aria-hidden className="relative h-52 w-20 shrink-0 overflow-hidden rounded-b-2xl rounded-t-md border border-foreground/35 bg-noir">
                  <div className="absolute inset-x-0 bottom-0 flex h-full origin-bottom flex-col-reverse transition-transform duration-500" style={{ transform: `scaleY(${selectedFragrances.length ? 0.2 + (oilConcentration / 40) * 0.72 : 0})`, transitionTimingFunction: "var(--ease-out)" }}>
                    {selectedFragrances.map((name, i) => <span key={name} className="pop-in flex-1" style={{ background: ["#dcb482", "#f0c88c", "#f8e8cb"][i] }} />)}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-muted-foreground">{selectedSize} at {oilConcentration}% oil</p>
                  <ul className="mt-3 space-y-1.5" aria-live="polite">
                    {selectedFragrances.map((name) => (
                      <li key={name}>
                        <button type="button" onClick={() => toggleFragrance(name)} aria-label={`Remove ${name}`} className="pop-in flex min-h-11 w-full items-center justify-between gap-2 border-b border-border text-left text-foreground transition-colors hover:text-primary">
                          <span className="truncate">{name}</span><X size={15} aria-hidden className="shrink-0" />
                        </button>
                      </li>
                    ))}
                    {selectedFragrances.length === 0 && <li className="leading-relaxed text-muted-foreground">Pick an oil and watch the vial fill.</li>}
                  </ul>
                </div>
              </div>
              <button type="button" onClick={handleAddToCart} className="btn-gold mt-7 w-full">
                <ShoppingCart className="h-4 w-4" aria-hidden /> {selectedFragrances.length ? `Add to cart, R${limits.price}` : `Pick up to ${limits.maxFragrances} oils`}
              </button>
              <p className="mt-4 text-center text-sm text-muted-foreground">We blend it once you order.</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SignatureFragranceSection;
