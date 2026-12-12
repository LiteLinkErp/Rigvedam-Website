import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { CTASection } from "@/components/home/CTASection";
import { DetailModal, DetailItem } from "@/components/DetailModal";
import { Zap, Box, FileText, Truck, CreditCard, BarChart3 } from "lucide-react";

const allFeatures: DetailItem[] = [
  {
    icon: Zap,
    image: "/images/sales.jpg",
    label: "Point of Sale",
    tagline: "Fast checkout that works even offline.",
    desc: "A till built for retail — barcode scanning, discount schemes, loyalty, and multiple tender types, online or off.",
    description: "LiteLink's POS is built for how a till actually operates — fast, offline-capable, and still fully connected to the rest of your business once you're back online.",
    highlights: [
      "Works fully offline — syncs automatically once connectivity returns",
      "Barcode and weighted-item (scale) scanning",
      "Discount schemes, bundle pricing, and loyalty points",
      "Cash and non-cash tender types, split across one sale",
      "Price Check, Exchange, Returns, and shift/till reconciliation built in",
      "Manager Review workflow for sales created offline",
    ],
  },
  {
    icon: Box,
    image: "/images/inventory.jpg",
    label: "Inventory",
    tagline: "Always know what you have — and where it is.",
    desc: "Multi-location stock tracking with batch/serial traceability, barcode scanning, and full movement history.",
    description: "Real-time stock visibility across every location, with the traceability and movement history a real retail or wholesale operation actually needs.",
    highlights: [
      "Multi-location, multi-warehouse stock tracking",
      "Batch, expiry, and serial-number traceability",
      "Barcode scanning across every transaction screen",
      "Material requisition, issue, transfer, and stock adjustment workflows",
      "Weighted-average costing with full cost history",
      "Stock balance, value, ledger, and movement reports by location",
    ],
  },
  {
    icon: FileText,
    image: "/images/trading.jpg",
    label: "Sales",
    tagline: "Quote to cash, one connected flow.",
    desc: "Sales quotations, orders, invoices, and returns — with price/discount governance and real GL/stock impact.",
    description: "A connected sales flow from first quote to final invoice, with the pricing controls and compliance a growing business needs.",
    highlights: [
      "Sales Quotation → Sales Order → Invoice, each convertible into the next",
      "Per-user price override and discount governance with manager approval",
      "Credit and cash sales, with deferred or immediate stock dispatch",
      "Sales returns and delivery tracking",
      "Built-in support for ZRA Smart Invoice (Zambia) and DGI e-invoicing (DRC)",
      "Full offline support with manager review for synced drafts",
    ],
  },
  {
    icon: Truck,
    image: "/images/fmcg.jpg",
    label: "Purchase",
    tagline: "From purchase order to paid bill, matched automatically.",
    desc: "Purchase orders, goods receipt, and purchase invoices — matched and reconciled without manual spreadsheets.",
    description: "The full purchase cycle, from raising a PO to receiving goods to paying the supplier bill, reconciled automatically instead of on a spreadsheet.",
    highlights: [
      "Purchase orders with landed-cost allocation",
      "Goods Receipt Note (GRN) matched against purchase orders",
      "Purchase invoices and purchase returns, reconciled automatically",
      "Multi-currency purchasing with real exchange-rate tracking",
      "Batch/serial capture at point of receipt",
      "Purchase register and pending-bills reports",
    ],
  },
  {
    icon: CreditCard,
    image: "/images/finance.jpg",
    label: "Finance",
    tagline: "Real double-entry bookkeeping, not a spreadsheet pretending to be one.",
    desc: "Full double-entry accounting — every sales, purchase, and payment transaction posts real journal entries automatically.",
    description: "Every transaction in LiteLink — a sale, a purchase, a payment — posts a real, balanced journal entry behind the scenes, so your books are always accurate and current.",
    highlights: [
      "Every transaction auto-posts balanced debit/credit journal entries",
      "Multi-currency accounting across base, local, and party currency",
      "Trial Balance, Profit & Loss, Balance Sheet, and Cash Flow Statement",
      "Payment/Receipt, Journal, Contra, and Expense vouchers",
      "Customer and Supplier ageing and pending-bills reports",
      "Bank reconciliation",
    ],
  },
  {
    icon: BarChart3,
    image: "/images/reporting.jpg",
    label: "Reports",
    tagline: "Real-time reports, no manual spreadsheets.",
    desc: "Reports across every module — sales, purchase, inventory, and finance — built in, not exported and rebuilt by hand.",
    description: "Every module feeds the same reporting engine, so you get real-time answers across sales, purchase, inventory, and finance without exporting data and rebuilding it in a spreadsheet.",
    highlights: [
      "Cross-module reports: Sales, Purchase, Inventory, Finance, Master Data",
      "Export to Excel/PDF with print-ready formatting",
      "Role-based access — reports gated per user permission",
      "Drill-down filters: location, date range, product, customer, supplier",
      "Customer and Supplier ageing and pending-bills reports",
      "Trial Balance, P&L, Balance Sheet, and Cash Flow Statement",
    ],
  },
];

const Features = () => {
  const [selected, setSelected] = useState<DetailItem | null>(null);

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Features — POS, Inventory, Sales, Purchase & Finance | LiteLink ERP</title>
        <meta name="description" content="Explore LiteLink ERP's modules — Point of Sale, Inventory, Sales, Purchase, Finance, and Reports. One offline-first platform for Zambia & DRC retail and wholesale businesses." />
        <meta property="og:title" content="LiteLink ERP Features" />
        <meta property="og:url" content="https://www.litelinkerp.com/features" />
      </Helmet>
      <Navbar />
      <section className="py-24 md:py-32 bg-gradient-hero bg-gradient-mesh">
        <div className="container">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold text-primary mb-3 uppercase tracking-wider">Features</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Every tool you need, unified</h1>
              <p className="text-muted-foreground text-lg">Six connected modules, one platform — built for Zambia & DRC retail and wholesale businesses, and it keeps working offline.</p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allFeatures.map((f) => (
              <StaggerItem key={f.label}>
                <button
                  onClick={() => setSelected(f)}
                  className="group w-full text-left rounded-xl border border-border bg-card shadow-soft hover:shadow-card-hover transition-all duration-300 h-full flex flex-col cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden"
                >
                  {/* Image header */}
                  {f.image && (
                    <div className="relative h-36 overflow-hidden shrink-0">
                      <img
                        src={f.image}
                        alt={f.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/15 to-black/55" />
                      <div className="absolute bottom-2.5 left-3.5">
                        <div className="h-7 w-7 rounded-lg bg-white/20 backdrop-blur-sm text-white flex items-center justify-center">
                          <f.icon size={14} />
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-semibold mb-1.5">{f.label}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed flex-1">{f.desc}</p>
                    <p className="text-xs text-primary font-medium mt-auto pt-3">Learn more →</p>
                  </div>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
      <CTASection />
      <Footer />

      <DetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
};

export default Features;
