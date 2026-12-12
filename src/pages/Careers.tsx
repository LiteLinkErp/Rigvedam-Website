import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";

const Careers = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Careers | LiteLink ERP</title>
      <meta name="description" content="No open roles right now — but we're always happy to hear from people who want to help build LiteLink ERP." />
      <meta property="og:title" content="Careers at LiteLink ERP" />
      <meta property="og:url" content="https://www.litelinkerp.com/careers" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-40 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-2xl text-center">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Careers</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">No open roles right now</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            We're a small team focused on Zambia & DRC right now. If that changes, we'll post openings
            here — but feel free to reach out if you think you could help.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-lg text-sm"
          >
            Get in touch
          </Link>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Careers;
