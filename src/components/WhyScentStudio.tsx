import { Link } from "react-router-dom";
import dropper from "@/assets/editorial/dropper.webp";

const pillars = [
  {
    title: "100% Oil-Based",
    text: "Sinks into skin for 10–12 hours of intensity, with no midday fade.",
  },
  {
    title: "Intensity that Stays",
    text: "Oil-fed formulas stay on your skin instead of evaporating into the air.",
  },
  {
    title: "Kind to Skin",
    text: "No harsh alcohol, no sting, no dryness, just clean fragrance oil.",
  },
  {
    title: "Everyday Luxury",
    text: "Designer-inspired scents from R120, so no need to save for special occasions.",
  },
  {
    title: "Clean & Safe",
    text: "No drying agents or harsh chemicals. High-concentration oil only.",
  },
  {
    title: "Confidence in a Bottle",
    text: "Inspired by the world's most iconic fragrance houses.",
  },
];

const WhyScentStudio = () => (
  <section className="bg-background px-5 py-28 md:px-10 md:py-40" aria-labelledby="why-title">
    <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
      <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-24 md:self-start">
        <img src={dropper} alt="Golden perfume oil falling from a dropper into a Scent Studio bottle" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div>
        <h2 id="why-title" className="type-title text-foreground">
          Why oil, <span className="type-accent gold-text">and why it lasts</span>
        </h2>
        <ul className="mt-12 border-t border-border">
          {pillars.map(({ title, text }) => (
            <li key={title} className="grid gap-1 border-b border-border py-6 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <h3 className="font-display text-2xl leading-tight text-foreground">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/catalog/men" className="btn-gold">Shop the collection</Link>
          <Link to="/find-my-scent" className="btn-ghost">Find my scent</Link>
        </div>
      </div>
    </div>
  </section>
);

export default WhyScentStudio;
