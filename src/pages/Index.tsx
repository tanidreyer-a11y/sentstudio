import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import Header from "@/components/Header";
import HomeHero from "@/components/home/HomeHero";
import Marquee from "@/components/home/Marquee";
import Statement from "@/components/home/Statement";
import Collections from "@/components/home/Collections";
import CurvedGallery from "@/components/home/CurvedGallery";
import Classics from "@/components/home/Classics";
import Spotlight from "@/components/home/Spotlight";
import ScentFamilies from "@/components/home/ScentFamilies";
import MatchMoment from "@/components/home/MatchMoment";
import WhyScentStudio from "@/components/WhyScentStudio";
import SignatureFragranceSection from "@/components/SignatureFragranceSection";
import DiscountCaptureSection from "@/components/DiscountCaptureSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import JournalPreview from "@/components/JournalPreview";
import NewsletterSection from "@/components/NewsletterSection";
import SiteFooter from "@/components/SiteFooter";

/**
 * Section order follows Tanid's reference recording. The curved gallery is his addition;
 * why oil, the offer, reviews and journal are Scent Studio's own and sit before the sign-up.
 */
const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <Seo meta={staticMeta("/")} />
    <main>
      <HomeHero />
      <Marquee />
      <Statement />
      <Collections />
      <Classics />
      <Spotlight id="aventus" />
      <CurvedGallery />
      <SignatureFragranceSection />
      <ScentFamilies />
      <MatchMoment />
      <WhyScentStudio />
      <DiscountCaptureSection />
      <TestimonialsSection />
      <JournalPreview />
      <NewsletterSection />
    </main>
    <SiteFooter />
  </div>
);

export default Index;
