import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import { Star } from "lucide-react";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import { whatsAppLink } from "@/lib/ordering";

const reviews = [
  { name: "Samantha Dreyer", rating: 5, text: "I'd like to extend my gratitude to Nathaniel from Scent Studio for providing exceptional service when I purchased my J'adore fragrance. The moment I smelled it, I was transported back to a joyful time in my life – truly nostalgic! Nathaniel's helpful and trustworthy approach made the experience even more special. Highly recommend the perfume products. Stunning!", perfume: "J'adore" },
  { name: "Blake", rating: 5, text: "I recently tried Scent Studio, and I'm genuinely impressed. Their perfumes are unique, long-lasting, and have a quality that stands out from the rest. Each scent feels carefully crafted and truly unforgettable. If you're looking for something distinctive and refined, I highly recommend Scent Studio.", perfume: "Creed Aventus" },
  { name: "Kealen", rating: 5, text: "My experience with Scent Studio was amazing. The quality of their products and attention to detail are next level. Definitely my go-to spot for unique, long-lasting scents.", perfume: "Dior Sauvage" },
  { name: "Leila", rating: 5, text: "Scent Studio has created a beautiful experience for me. Their scents not only smell phenomenal, but last incredibly long. When I step out of the house wearing their Good Girl fragrance, I get countless compliments and questions about what scent I'm wearing. Their fragrances are also oil-based, benefitting the skin more compared to most perfume brands. I highly recommend buying from Scent Studio!", perfume: "Good Girl" },
];

const ReviewsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Seo meta={staticMeta("/reviews")} />
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="font-sans text-sm tracking-[0.4em] uppercase text-primary mb-4">Testimonials</p>
            <h1 className="font-display text-4xl md:text-5xl font-light text-foreground">Customer Reviews</h1>
            <div className="w-16 h-px bg-primary mx-auto mt-8" />
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="p-8 bg-card border border-border">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className={j < review.rating ? "text-primary fill-primary" : "text-muted-foreground"}
                    />
                  ))}
                </div>
                <p className="font-body text-base text-muted-foreground leading-relaxed mb-4">"{review.text}"</p>
                <div>
                  <p className="font-display text-sm text-foreground">{review.name}</p>
                  {review.perfume && <p className="font-sans text-xs tracking-wider text-primary">{review.perfume}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto text-center mt-16">
            <p className="font-display text-2xl md:text-3xl font-light text-foreground">And plenty more happy customers</p>
            <p className="font-body text-base text-muted-foreground mt-3">
              Bought from Scent Studio? We'd love to hear what you think.
            </p>
            <a
              href={whatsAppLink("Hi Scent Studio! I'd like to leave a review: ")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block px-8 py-4 border border-primary text-primary font-sans text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
            >
              Send us your review
            </a>
          </div>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
};

export default ReviewsPage;
