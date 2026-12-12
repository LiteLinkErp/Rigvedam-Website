import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { CTASection } from "@/components/home/CTASection";

const Blog = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Blog | LiteLink ERP</title>
      <meta name="description" content="Updates and guides from the LiteLink ERP team — coming soon." />
      <meta property="og:title" content="LiteLink ERP Blog" />
      <meta property="og:url" content="https://www.litelinkerp.com/blog" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-40 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-3xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Blog</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Coming soon</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're just getting started — guides and updates for Zambia & DRC retail and wholesale
            businesses will be posted here. In the meantime, reach out to us directly with any questions.
          </p>
        </ScrollReveal>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default Blog;
