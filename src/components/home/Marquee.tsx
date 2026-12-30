const items = [
  "Oil-based perfume",
  "No alcohol",
  "Inspired by the scents you know",
  "30, 50 and 100ml",
  "From R120",
  "Delivered across South Africa",
];

/** Constant motion, so linear and on the compositor. Duplicated once so the loop never shows a seam. */
const Marquee = () => (
  <section aria-label="Why Scent Studio" className="border-y border-border bg-background py-5">
    <div className="flex overflow-hidden">
      <div className="marquee-track flex shrink-0 items-center gap-10 pr-10 will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-xl italic text-foreground/80 md:text-2xl">
            {item}
            <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-primary" />
          </span>
        ))}
      </div>
    </div>
    <p className="mt-4 text-center text-[0.7rem] tracking-[0.08em] text-muted-foreground">
      All fragrances are inspired alternatives, not original designer products.
    </p>
  </section>
);

export default Marquee;
