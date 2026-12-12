import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Resources = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Resources | LiteLink ERP</title>
      <meta
        name="description"
        content="Guides and documentation for LiteLink ERP — coming soon."
      />
      <meta property="og:title" content="Resources | LiteLink ERP" />
      <meta property="og:url" content="https://www.litelinkerp.com/resources" />
    </Helmet>

    <Navbar />

    <section className="py-24 md:py-40 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-2xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Resources</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-5">Coming soon</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Guides and documentation are on the way. In the meantime, reach out directly and we'll
            walk you through anything you need.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Contact us <ArrowRight size={15} />
          </Link>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Resources;
