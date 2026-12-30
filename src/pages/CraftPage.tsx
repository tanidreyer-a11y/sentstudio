import Seo from "@/components/Seo";
import { staticMeta } from "@/lib/seo";
import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";
import SignatureFragranceSection from "@/components/SignatureFragranceSection";

/** Craft your own scent: the story, then the blend builder. */
const CraftPage = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <Seo meta={staticMeta("/craft-your-own")} />
    <main><SignatureFragranceSection /></main>
    <SiteFooter />
  </div>
);
export default CraftPage;
