import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, WifiOff, Coins, ShieldCheck, MessageCircle, Shield } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

const timeline = [
  {
    step: "01",
    title: "Tell us about your business",
    desc: "A short conversation (by WhatsApp, call, or the contact form) about how many locations you run, what you sell, and what you're using today.",
    duration: "Same day",
  },
  {
    step: "02",
    title: "Set up & configuration",
    desc: "We help you configure LiteLink for your business — currencies, tax groups, product catalog, and user accounts.",
    duration: "A few days",
  },
  {
    step: "03",
    title: "Free 30-day trial",
    desc: "Run your business on LiteLink with no cost and no credit card required, so you can see it working with your own data before you decide.",
    duration: "30 days",
  },
  {
    step: "04",
    title: "Go live",
    desc: "Switch over fully once you're confident — we're reachable throughout to help with anything that comes up.",
    duration: "Ongoing",
  },
];

const builtIn = [
  { icon: WifiOff, title: "Offline-first", desc: "POS, inventory, sales, and purchase keep working with no connection, and sync automatically once you're back online." },
  { icon: Coins, title: "Multi-currency", desc: "USD, CDF, and ZMW with real exchange-rate tracking across base, local, and party currency." },
  { icon: ShieldCheck, title: "E-invoicing compliance", desc: "ZRA Smart Invoice (Zambia) and DGI e-invoicing (DRC) built into your normal Sales Invoice flow." },
  { icon: MessageCircle, title: "WhatsApp-first support", desc: "Reach a real person on WhatsApp, email, or phone — no ticket queue to wait in." },
];

const DRC = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>LiteLink ERP for Zambia & DRC</title>
      <meta
        name="description"
        content="LiteLink ERP is built specifically for Zambia and DRC retail and wholesale businesses — offline-first, multi-currency, and ready for ZRA Smart Invoice and DGI e-invoicing compliance."
      />
      <meta
        property="og:title"
        content="LiteLink ERP for Zambia & DRC"
      />
      <meta
        property="og:description"
        content="Offline-first ERP and POS, multi-currency, and e-invoicing compliance for Zambia and DRC retail and wholesale businesses."
      />
      <meta property="og:url" content="https://www.litelinkerp.com/drc" />
    </Helmet>

    <Navbar />

    {/* Hero */}
    <section
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #4F46E5 100%)" }}
    >
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="container relative max-w-3xl">
        <ScrollReveal>
          <p className="text-sm font-semibold text-[#F59E0B] mb-4 uppercase tracking-wider">Zambia & DRC</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Built For This Market,
            <br />Not Adapted To It
          </h1>
          <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-2xl">
            LiteLink ERP was designed from the start for Zambia and DRC's retail and wholesale
            businesses — not retrofitted from software built somewhere else. Offline-first,
            multi-currency, and ready for the new e-invoicing requirements in both countries.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-lg"
          >
            Talk to us <ArrowRight size={16} />
          </Link>
        </ScrollReveal>
      </div>
    </section>

    {/* What's built in */}
    <section className="py-20 md:py-28 bg-white">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
              What's built in
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The realities of this market, handled
            </h2>
            <p className="text-muted-foreground text-lg">
              Not bolted-on add-ons — these are first-class features of the product.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {builtIn.map((b) => (
            <StaggerItem key={b.title}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft h-full">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <b.icon size={20} />
                </div>
                <h3 className="font-bold mb-1.5">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>

    {/* Getting started timeline */}
    <section className="py-20 md:py-28 bg-slate-50">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">
              How it works
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From first message to live, free to try
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto">
          {timeline.map((t, i) => (
            <ScrollReveal key={t.step} delay={i * 0.08}>
              <div className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="h-11 w-11 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {t.step}
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-px flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8 last:pb-0 flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-lg">{t.title}</h3>
                    <span className="text-xs bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium">
                      {t.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{t.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 bg-white">
      <div className="container text-center">
        <ScrollReveal>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield size={18} className="text-primary" />
            <p className="text-sm font-semibold text-primary uppercase tracking-wider">
              By Rigvedam Innovations
            </p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to see it on your own business?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            Start your free 30-day trial, or talk to us first — we'll walk you through it.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-7 py-3.5 rounded-full transition-colors shadow-lg"
          >
            Talk to us <ArrowRight size={16} />
          </Link>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default DRC;
