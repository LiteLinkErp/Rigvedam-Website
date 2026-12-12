import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Changelog = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Changelog | LiteLink ERP</title>
      <meta name="description" content="Product updates for LiteLink ERP — coming soon." />
      <meta property="og:title" content="LiteLink ERP Changelog" />
      <meta property="og:url" content="https://www.litelinkerp.com/changelog" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-40 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-2xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Changelog</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Coming soon</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We'll publish release notes here as new features ship. Questions about a specific feature?
            Reach out and we'll tell you directly.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Changelog;
