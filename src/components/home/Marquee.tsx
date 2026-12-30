const items = ["Oil-based perfume", "No alcohol", "Inspired by the scents you know", "30, 50 and 100ml", "From R120", "Delivered across South Africa"];

/** Roman and italic take turns on one slow line. */
const Marquee = () => (
  <section aria-label="Why Scent Studio" className="bg-background py-7">
    <div className="flex overflow-hidden">
      <div className="marquee-track flex shrink-0 items-center will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className={`flex items-center whitespace-nowrap font-display text-2xl text-foreground/80 md:text-4xl ${i % 2 ? "italic text-gold-light" : ""}`}>
            {item}
            <span aria-hidden className="mx-8 h-1 w-1 rounded-full bg-primary" />
          </span>
        ))}
      </div>
    </div>
    <p className="mt-5 px-5 text-center text-xs text-muted-foreground">All fragrances are inspired alternatives, not original designer products.</p>
  </section>
);
export default Marquee;
