import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Integrations = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Integrations | LiteLink ERP</title>
      <meta name="description" content="LiteLink ERP integrations — coming soon." />
      <meta property="og:title" content="LiteLink ERP Integrations" />
      <meta property="og:url" content="https://www.litelinkerp.com/integrations" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-40 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-2xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Integrations</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">Coming soon</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            LiteLink is a complete, connected platform on its own — POS, inventory, sales, purchase,
            and finance in one place. If you need a specific integration, let us know what you have
            in mind.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Request an integration <ArrowRight size={15} />
          </Link>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Integrations;
