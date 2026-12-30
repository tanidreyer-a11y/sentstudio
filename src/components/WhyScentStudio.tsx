import { Link } from "react-router-dom";
import { Droplets, Heart, Sparkles, Clock, Gem, Shield } from "lucide-react";
import dropper from "@/assets/editorial/dropper.webp";

const pillars = [
  {
    icon: Droplets,
    title: "100% Oil-Based",
    text: "Sinks into skin for 10–12 hours of intensity — no midday fade.",
  },
  {
    icon: Clock,
    title: "Intensity that Stays",
    text: "Oil-fed formulas stay on your skin instead of evaporating into the air.",
  },
  {
    icon: Heart,
    title: "Kind to Skin",
    text: "No harsh alcohol, no sting, no dryness — just clean fragrance oil.",
  },
  {
    icon: Gem,
    title: "Everyday Luxury",
    text: "Designer-inspired scents from R120 — no need to save for special occasions.",
  },
  {
    icon: Shield,
    title: "Clean & Safe",
    text: "No drying agents or harsh chemicals. High-concentration oil only.",
  },
  {
    icon: Sparkles,
    title: "Confidence in a Bottle",
    text: "Inspired by the world's most iconic fragrance houses.",
  },
];

const WhyScentStudio = () => (
  <section className="bg-noir px-5 py-28 md:px-10 md:py-40" aria-labelledby="why-title">
    <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
      <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-24 md:self-start">
        <img src={dropper} alt="Golden perfume oil falling from a dropper into a Scent Studio bottle" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div>
        <h2 id="why-title" className="type-title text-foreground">
          Why oil, <span className="type-accent gold-text">and why it lasts</span>
        </h2>
        <ul className="mt-12 border-t border-border">
          {pillars.map(({ icon: Icon, title, text }) => (
            <li key={title} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-border py-6">
              <Icon className="mt-1 h-5 w-5 text-primary" strokeWidth={1.4} aria-hidden />
              <div>
                <h3 className="font-display text-2xl text-foreground">{title}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">{text}</p>
              </div>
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
