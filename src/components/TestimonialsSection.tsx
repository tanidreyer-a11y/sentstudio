import { Link } from "react-router-dom";

const testimonials = [
  { name: "Samantha Dreyer", text: "I'd like to extend my gratitude to Nathaniel from Scent Studio for providing exceptional service when I purchased my J'adore fragrance. The moment I smelled it, I was transported back to a joyful time in my life – truly nostalgic!", perfume: "J'adore" },
  { name: "Blake", text: "I recently tried Scent Studio, and I'm genuinely impressed. Their perfumes are unique, long-lasting, and have a quality that stands out from the rest. Each scent feels carefully crafted and truly unforgettable.", perfume: "Creed Aventus" },
  { name: "Kealen", text: "My experience with Scent Studio was amazing. The quality of their products and attention to detail are next level. Definitely my go-to spot for unique, long-lasting scents.", perfume: "Dior Sauvage" },
  { name: "Leila", text: "Scent Studio has created a beautiful experience for me. Their scents not only smell phenomenal, but last incredibly long. I get countless compliments and questions about what scent I'm wearing.", perfume: "Good Girl" },
];

const TestimonialsSection = () => (
  <section className="bg-background px-5 py-24 md:px-10 md:py-32" aria-labelledby="reviews-title">
    <div className="mx-auto max-w-[1500px]">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-8">
        <h2 id="reviews-title" className="type-title text-foreground">What people <span className="italic gold-text">say</span></h2>
        <Link to="/reviews" className="inline-flex min-h-11 items-center border-b border-primary/50 text-sm text-gold-light transition-colors hover:border-primary">Read all reviews</Link>
      </div>
      <div className="grid gap-x-16 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col justify-between border-b border-border py-9">
            <blockquote className="font-display text-2xl leading-snug text-foreground md:text-[1.75rem]">{t.text}</blockquote>
            <figcaption className="mt-6 text-sm text-muted-foreground"><span className="text-foreground">{t.name}</span>, wears our oil inspired by {t.perfume}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
