import { useState } from "react";
import { Layers, GraduationCap, Headphones, RefreshCw } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { DetailModal, DetailItem } from "@/components/DetailModal";

const services: DetailItem[] = [
  {
    icon: Layers,
    label: "Implementation & Setup",
    tagline: "Get set up fast — days, not weeks.",
    desc: "Configuration, user accounts, and product catalog setup to get your business running on LiteLink.",
    description: "We help you configure LiteLink for your actual business — currencies, tax groups, products, and users — so you're running real transactions quickly, not stuck in a long setup process.",
    highlights: [
      "Currency, tax group, and company configuration",
      "Product catalog and opening stock setup",
      "User accounts and permission setup",
      "Guided walkthrough of your specific workflows",
    ],
  },
  {
    icon: RefreshCw,
    label: "Data Migration",
    tagline: "Switch without losing your history.",
    desc: "Bringing your existing product, customer, and stock data into LiteLink.",
    description: "If you're moving from spreadsheets or another system, we help import your existing products, customers, suppliers, and opening stock so you're not starting from zero.",
    highlights: [
      "Product, customer, and supplier data import",
      "Opening stock and starting balances setup",
      "Data validation before you go live",
    ],
  },
  {
    icon: GraduationCap,
    label: "Training",
    tagline: "Your team, productive from day one.",
    desc: "Walkthroughs for your team — from the till to the back office.",
    description: "A short, practical walkthrough of the screens your team actually uses — cashiers on the till, back-office staff on inventory and finance — so everyone knows what to do before go-live.",
    highlights: [
      "Role-based walkthroughs (cashier, back office, manager)",
      "Covers your real product catalog and workflows",
      "Delivered over a call or WhatsApp video",
    ],
  },
  {
    icon: Headphones,
    label: "Ongoing Support",
    tagline: "A real person, not a ticket queue.",
    desc: "WhatsApp, email, and phone support when you need it.",
    description: "Once you're live, support is a WhatsApp message or a phone call away — not a ticket that disappears into a queue.",
    highlights: [
      "WhatsApp, email, and phone support",
      "Direct access to the team that built the product",
    ],
  },
];

export const ServicesSection = () => {
  const [selected, setSelected] = useState<DetailItem | null>(null);

  return (
    <section className="py-24 md:py-32 bg-surface-sunken">
      <div className="container">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Services we provide</h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to get live on LiteLink and stay supported after.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => (
            <StaggerItem key={s.label}>
              <button
                onClick={() => setSelected(s)}
                className="w-full text-left rounded-xl border border-border bg-card p-6 shadow-soft hover:shadow-card-hover transition-all duration-300 h-full flex flex-col gap-3 cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <s.icon size={20} />
                </div>
                <h3 className="font-semibold text-base">{s.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <p className="text-xs text-primary font-medium mt-auto pt-1">Learn more →</p>
              </button>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <DetailModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
