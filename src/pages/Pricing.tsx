import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { APP_REGISTER_URL } from "@/lib/app-links";

const plans = [
  {
    name: "Starter",
    price: "$19",
    period: "/mo",
    desc: "For a single-location shop.",
    cta: "Start Free Trial",
    href: APP_REGISTER_URL,
    external: true,
    variant: "outline" as const,
    features: [
      "1-2 users",
      "Point of Sale",
      "Core Inventory",
      "Basic Sales & Purchase",
      "Email support",
      "Standard reports",
    ],
  },
  {
    name: "Growth",
    price: "$49",
    period: "/mo",
    desc: "For multi-location retailers & small wholesalers.",
    cta: "Start Free Trial",
    href: APP_REGISTER_URL,
    external: true,
    variant: "gradient" as const,
    popular: true,
    features: [
      "Up to 5 users, 3 locations",
      "Full Sales, Purchase & Inventory cycle",
      "Finance module (double-entry)",
      "Multi-currency",
      "Priority support",
      "Custom reports",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For multi-entity distributors with complex needs.",
    cta: "Contact Sales",
    href: "/contact",
    external: false,
    variant: "outline" as const,
    features: [
      "Unlimited users & locations",
      "Everything in Growth",
      "Multi-entity accounting",
      "Dedicated account manager",
      "Priority SLA",
    ],
  },
];

const faqs = [
  { q: "Can I switch plans later?", a: "Absolutely. You can upgrade or downgrade at any time. Changes take effect at the start of your next billing cycle, and we prorate the difference." },
  { q: "Is there a free trial?", a: "Yes — every plan comes with a 30-day free trial. No credit card required. You get full access to all features in your chosen tier." },
  { q: "What happens to my data if I cancel?", a: "Your data remains accessible for 30 days after cancellation. You can export everything at any time. After 30 days, data is permanently deleted." },
  { q: "Do you offer discounts for annual billing?", a: "Yes, annual billing is available and saves you compared to paying monthly — contact us for the exact annual rate." },
  { q: "Does LiteLink work without internet?", a: "Yes — LiteLink is offline-first. Sales, stock, and purchases keep working with no connection, and sync automatically once you're back online." },
  { q: "Are ZRA Smart Invoice and DRC e-invoicing supported?", a: "Yes — LiteLink is built to handle Zambia's ZRA Smart Invoice and DRC's DGI e-invoicing requirements as part of your normal Sales workflow." },
];

const Pricing = () => (
  <div className="min-h-screen">
    <Helmet>
      <title>Pricing — Simple & Transparent | LiteLink ERP</title>
      <meta name="description" content="LiteLink ERP pricing for Zambia & DRC — Starter, Growth, and Enterprise plans. No hidden fees, 30-day free trial, starting at $19/mo." />
      <meta property="og:title" content="LiteLink ERP Pricing — Simple & Transparent" />
      <meta property="og:url" content="https://www.litelinkerp.com/pricing" />
    </Helmet>
    <Navbar />

    <section className="py-24 md:py-32 bg-gradient-hero bg-gradient-mesh">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Pricing</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, transparent pricing</h1>
            <p className="text-muted-foreground text-lg">No hidden fees, no per-module charges. Pick a plan that fits, and scale when you're ready.</p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p) => (
            <StaggerItem key={p.name}>
              <div className={`relative flex flex-col rounded-2xl border bg-card p-8 shadow-soft h-full ${p.popular ? "border-primary shadow-medium" : "border-border"}`}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-1">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{p.price}</span>
                    <span className="text-sm text-muted-foreground">{p.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button variant={p.variant} size="lg" className="w-full" asChild>
                  {p.external ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer">{p.cta}</a>
                  ) : (
                    <Link to={p.href}>{p.cta}</Link>
                  )}
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>

    {/* FAQ */}
    <section className="py-24 md:py-32">
      <div className="container max-w-2xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Frequently asked questions</h2>
            <p className="text-muted-foreground">Can't find what you're looking for? <Link to="/contact" className="text-primary hover:underline">Contact us</Link>.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-6 data-[state=open]:shadow-soft transition-shadow">
                <AccordionTrigger className="text-sm font-medium hover:no-underline py-4">{f.q}</AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>

    <Footer />
  </div>
);

export default Pricing;
