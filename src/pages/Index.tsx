import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/home/Hero";
import { PainSolution } from "@/components/home/PainSolution";
import { CoreModules } from "@/components/home/CoreModules";
import { IndustrySolutionsTabs } from "@/components/home/IndustrySolutionsTabs";
import { DRCHighlight } from "@/components/home/DRCHighlight";
import { PartnerSection } from "@/components/home/PartnerSection";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { CTASection } from "@/components/home/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>LiteLink ERP — Offline-First ERP &amp; POS for Zambia &amp; DRC</title>
      <meta
        name="description"
        content="LiteLink ERP unifies POS, inventory, sales, purchase, and finance into one offline-first platform built for Zambia and DRC retail and wholesale businesses."
      />
      <meta property="og:title" content="LiteLink ERP — Offline-First ERP & POS for Zambia & DRC" />
      <meta
        property="og:description"
        content="POS, inventory, sales, purchase, and finance in one platform that works even when your connection doesn't."
      />
      <meta property="og:url" content="https://www.litelinkerp.com/" />
    </Helmet>

    <Navbar />
    <Hero />
    <PainSolution />
    <CoreModules />
    <IndustrySolutionsTabs />
    <DRCHighlight />
    <PartnerSection />
    <PricingTeaser />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
