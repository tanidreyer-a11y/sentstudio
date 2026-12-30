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
import FindYourScent from "@/components/home/FindYourScent";
import WhyScentStudio from "@/components/WhyScentStudio";
import SignatureFragranceSection from "@/components/SignatureFragranceSection";
import DiscountCaptureSection from "@/components/DiscountCaptureSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import JournalPreview from "@/components/JournalPreview";
import NewsletterSection from "@/components/NewsletterSection";
import SiteFooter from "@/components/SiteFooter";

/**
 * The page in one breath: the wordmark and the bottle, why oil, three ways in, the curved wall of
 * photographs, the classics, one scent up close, shop by smell, craft your own, get matched, then the
 * offer, the people who bought, the journal and the footer.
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
      <CurvedGallery />
      <Classics />
      <Spotlight id="aventus" />
      <ScentFamilies />
      <WhyScentStudio />
      <SignatureFragranceSection />
      <FindYourScent />
      <DiscountCaptureSection />
      <TestimonialsSection />
      <JournalPreview />
      <NewsletterSection />
    </main>
    <SiteFooter />
  </div>
);

export default Index;
