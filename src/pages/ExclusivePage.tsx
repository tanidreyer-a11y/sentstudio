import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import PerfumeCard from "@/components/PerfumeCard";
import { perfumes } from "@/data/perfumes";
import driftwood from "@/assets/editorial/dark-driftwood-gold.webp";

/** Premium (from R150) and ultra premium (from R200) oils, his then hers. */
const ExclusivePage = () => {
  const exclusive = perfumes.filter((p) => (p.prices["30ml"] ?? 0) >= 130);
  const groups = [
    { title: "For him", list: exclusive.filter((p) => p.gender === "men") },
    { title: "For her", list: exclusive.filter((p) => p.gender === "women") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Seo meta={staticMeta("/exclusive")} />
      <section className="relative h-[78svh] min-h-[520px] overflow-hidden">
        <img src={driftwood} alt="A gold-capped Scent Studio bottle set inside dark driftwood" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-end px-5 pb-14 md:px-10">
          <h1 className="type-display max-w-3xl text-foreground">
            The exclusive <span className="type-accent gold-text">collection</span>
          </h1>
          <p className="mt-5 max-w-md text-foreground/80">
            Our premium and ultra premium oils: {exclusive.length} scents, from R150.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-[1500px] space-y-24 px-5 py-20 md:px-10">
        {groups.map((g) => (
          <section key={g.title} aria-labelledby={`ex-${g.title}`}>
            <div className="mb-8 flex items-baseline justify-between border-b border-border pb-4">
              <h2 id={`ex-${g.title}`} className="type-title text-foreground">{g.title}</h2>
              <p className="text-sm text-muted-foreground">{g.list.length} oils</p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 md:gap-x-6">
              {g.list.map((p) => (
                <PerfumeCard key={p.id} perfume={p} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
};

export default ExclusivePage;
