import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { CTASection } from "@/components/home/CTASection";
import { Shield, Lock, Eye, Database, Users } from "lucide-react";

const pillars = [
  {
    icon: <Lock size={22} />,
    title: "Encryption in transit",
    desc: "All traffic to LiteLink is encrypted over HTTPS/TLS.",
  },
  {
    icon: <Database size={22} />,
    title: "Tenant data isolation",
    desc: "Every business's data is isolated at the database level using row-level security policies — your data is never visible to another tenant, by design, enforced at the database itself rather than just in the application.",
  },
  {
    icon: <Users size={22} />,
    title: "Role-based permissions",
    desc: "Every screen and action is gated by per-user permissions — view, add, edit, and approve rights are set individually per person, not all-or-nothing.",
  },
  {
    icon: <Eye size={22} />,
    title: "Immutable transaction history",
    desc: "Once a document (invoice, GRN, voucher) is approved, it can't be edited — corrections are always a new reversing entry, never a silent edit. This keeps your financial history trustworthy.",
  },
];

const Security = () => (
  <div className="min-h-screen">
    <Navbar />

    <section className="py-24 md:py-32 bg-gradient-hero bg-gradient-mesh">
      <div className="container max-w-3xl">
        <ScrollReveal>
          <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Security</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">How we protect your data</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We're a focused team, not a large enterprise vendor — here's plainly what's actually in
            place today to protect your business data.
          </p>
        </ScrollReveal>
      </div>
    </section>

    {/* Pillars */}
    <section className="py-24 md:py-32">
      <div className="container">
        <StaggerContainer className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {pillars.map((p) => (
            <StaggerItem key={p.title}>
              <div className="rounded-xl border border-border bg-card p-6 shadow-soft h-full">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">{p.icon}</div>
                <h3 className="font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>

    {/* Contact */}
    <section className="py-24 md:py-32 bg-surface-sunken">
      <div className="container max-w-2xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-border bg-card p-10 shadow-soft text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary mx-auto mb-6">
              <Shield size={26} />
            </div>
            <h2 className="text-2xl font-bold mb-3">Found a security issue, or have a question?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Email us directly at <span className="text-primary font-medium">info@litelinkerp.com</span> —
              we'll respond personally.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    <CTASection />
    <Footer />
  </div>
);

export default Security;
