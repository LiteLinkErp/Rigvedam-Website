import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { CTASection } from "@/components/home/CTASection";

const values = [
  { title: "Built for this market", desc: "Not adapted from software built somewhere else — offline-first and multi-currency from day one." },
  { title: "No hidden fees", desc: "Transparent pricing, a real 30-day free trial, and no surprise charges." },
  { title: "Support you can actually reach", desc: "WhatsApp, email, and phone — a real person, not a ticket queue." },
  { title: "Built to stay compliant", desc: "ZRA Smart Invoice and DGI e-invoicing requirements handled as part of the product, not left for you to manage separately." },
];

const About = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>About Us | LiteLink ERP</title>
      <meta name="description" content="LiteLink ERP, by Rigvedam Innovations — an offline-first ERP and POS platform built specifically for Zambia and DRC retail and wholesale businesses." />
      <meta property="og:title" content="About LiteLink ERP" />
      <meta property="og:url" content="https://www.litelinkerp.com/about" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-32 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-3xl">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">About Us</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Built specifically for Zambia & DRC</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            LiteLink ERP, by Rigvedam Innovations, was built from the ground up for retail and wholesale
            businesses in Zambia and DRC — markets where connectivity is unreliable, multiple currencies
            are a daily reality, and new e-invoicing requirements now matter to every VAT-registered
            business.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Rather than adapt software built for a different market, LiteLink treats offline-first design,
            multi-currency accounting, and local compliance as core features — not add-ons.
          </p>
        </ScrollReveal>
      </div>
    </section>

    {/* Values */}
    <section className="py-24 md:py-32">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What we stand for</h2>
            <p className="text-muted-foreground text-lg">The principles that guide every decision we make.</p>
          </div>
        </ScrollReveal>
        <StaggerContainer className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {values.map((v) => (
            <StaggerItem key={v.title}>
              <div className="rounded-xl border border-border bg-card p-6 shadow-soft h-full">
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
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

export default About;
