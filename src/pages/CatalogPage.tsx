import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import PerfumeCard from "@/components/PerfumeCard";
import { getPerfumesByGender } from "@/data/perfumes";
import { familyLabel, getScentFamily, type ScentFamily } from "@/lib/perfume-images";
import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const familyOrder: ScentFamily[] = ["woody", "gourmand", "floral", "citrus", "spiced", "fresh", "aquatic"];
const sorts = [
  { value: "name", label: "A to Z" },
  { value: "price", label: "Price, low to high" },
] as const;

const CatalogPage = () => {
  const { gender } = useParams<{ gender: string }>();
  const validGender = gender === "men" || gender === "women" ? gender : "men";
  const [params, setParams] = useSearchParams();
  const family = (params.get("family") as ScentFamily | null) ?? null;
  const sort = params.get("sort") === "price" ? "price" : "name";
  const all = getPerfumesByGender(validGender);

  const families = useMemo(() => familyOrder.filter((f) => all.some((p) => getScentFamily(p) === f)), [all]);
  const shown = useMemo(() => {
    const list = family ? all.filter((p) => getScentFamily(p) === family) : all;
    const price = (p: (typeof all)[number]) => p.prices["30ml"] ?? p.prices["50ml"] ?? p.prices["100ml"] ?? 0;
    return [...list].sort((a, b) => (sort === "price" ? price(a) - price(b) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)));
  }, [all, family, sort]);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const chip = (active: boolean) =>
    cn(
      "min-h-[2.5rem] rounded-full border px-4 text-[0.8rem] transition-colors duration-200",
      active ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground/75 hover:border-primary/70 hover:text-foreground",
    );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Seo meta={staticMeta(`/catalog/${validGender}`)} />
      <main className="mx-auto max-w-[1500px] px-5 pb-28 pt-32 md:px-10 md:pt-40">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h1 className="type-display text-foreground">
            {validGender === "men" ? "For him" : "For her"}
            <span className="ml-4 align-top font-sans text-base tracking-normal text-muted-foreground">{all.length} oils</span>
          </h1>
          <Link to={validGender === "men" ? "/catalog/women" : "/catalog/men"} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            {validGender === "men" ? "Shop for her instead" : "Shop for him instead"}
          </Link>
        </div>

        <div className="sticky top-16 z-20 -mx-5 mt-10 border-b border-border bg-background/85 px-5 py-4 backdrop-blur-xl md:top-20 md:-mx-10 md:px-10">
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setParam("family", null)} className={chip(!family)}>All</button>
            {families.map((f) => (
              <button key={f} onClick={() => setParam("family", f)} className={chip(family === f)}>
                {familyLabel[f]}
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 text-[0.8rem] text-muted-foreground">
              <span className="hidden sm:inline">Sort</span>
              <select
                value={sort}
                onChange={(e) => setParam("sort", e.target.value === "name" ? null : e.target.value)}
                className="h-10 rounded-full border border-border bg-background px-3 text-foreground focus:border-primary focus:outline-none"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {shown.length} {family ? `${familyLabel[family].toLowerCase()} ` : ""}oil{shown.length === 1 ? "" : "s"}
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
          {shown.map((p, i) => (
            <PerfumeCard key={p.id} perfume={p} priority={i < 4} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};

export default CatalogPage;
