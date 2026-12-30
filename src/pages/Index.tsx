import { Navigate } from "react-router-dom";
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
import DiscountCaptureSection from "@/components/DiscountCaptureSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import JournalPreview from "@/components/JournalPreview";
import NewsletterSection from "@/components/NewsletterSection";
import SiteFooter from "@/components/SiteFooter";

/**
 * The order is the argument: promise (hero), proof (reviews), the ways in (collections, scent type),
 * the oils themselves, why they last, help for the undecided, then the offer and the sign-up.
 */
const Index = () => {
  // Old links to the blend builder, which used to be a section of this page
  if (window.location.hash === "#signature") return <Navigate to="/craft-your-own" replace />;
  return (
  <div className="min-h-screen bg-background">
    <Header />
    <Seo meta={staticMeta("/")} />
    <main>
      <HomeHero />
      <Marquee />
      <Statement />
      <TestimonialsSection />
      <Collections />
      <ScentFamilies />
      <Classics />
      <Spotlight id="aventus" />
      <CurvedGallery />
      <WhyScentStudio />
      <MatchMoment />
      <DiscountCaptureSection />
      <JournalPreview />
      <NewsletterSection />
    </main>
    <SiteFooter />
  </div>
  );
};

export default Index;
