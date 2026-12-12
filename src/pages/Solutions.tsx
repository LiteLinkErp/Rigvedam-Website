import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IndustrySolutions } from "@/components/home/IndustrySolutions";
import { CTASection } from "@/components/home/CTASection";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { MapPin } from "lucide-react";

const locations = [
  { city: "Zambia", region: "Lusaka & nationwide", flag: "🇿🇲" },
  { city: "DR Congo", region: "Kinshasa & Lubumbashi", flag: "🇨🇩" },
];

const Solutions = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Solutions for Retail & Wholesale | LiteLink ERP</title>
      <meta name="description" content="LiteLink ERP solutions for retail shops and wholesale/distribution businesses in Zambia and DRC — offline-first POS, inventory, sales, purchase, and finance." />
      <meta property="og:title" content="Solutions for Retail & Wholesale | LiteLink ERP" />
      <meta property="og:url" content="https://www.litelinkerp.com/solutions" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-32 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-3xl">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Solutions</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Built for your business, not generic software</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Whether you run a single shop or a multi-location distribution business, LiteLink is
            configured for how retail and wholesale actually work in Zambia and DRC.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <IndustrySolutions />

    {/* Where we serve */}
    <section className="py-24 md:py-32 bg-surface-sunken">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Where We Serve</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Zambia & DRC</h2>
            <p className="text-muted-foreground text-lg">
              Built specifically for these two markets — not adapted from somewhere else.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {locations.map((loc) => (
            <StaggerItem key={loc.city}>
              <div className="rounded-xl border border-border bg-card p-5 text-center shadow-soft hover:shadow-card-hover transition-shadow duration-300">
                <div className="text-3xl mb-2">{loc.flag}</div>
                <div className="flex items-center justify-center gap-1 text-sm font-semibold mb-1">
                  <MapPin size={12} className="text-primary" />
                  {loc.city}
                </div>
                <p className="text-xs text-muted-foreground">{loc.region}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default Solutions;
