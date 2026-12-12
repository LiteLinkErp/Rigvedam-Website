import { Store, Warehouse, AlertCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface IndustryPainPoint {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface IndustrySolution {
  title: string;
  desc: string;
}

export interface IndustryData {
  slug: string;
  label: string;
  icon: LucideIcon;
  image: string;
  tagline: string;
  desc: string;
  headline: string;
  subtext: string;
  painPoints: IndustryPainPoint[];
  solutions: IndustrySolution[];
  metaDesc: string;
}

// Two real segments LiteLink ERP actually targets in Zambia & DRC — no
// fabricated KPIs or testimonials here; nothing replaces real customer
// proof until there is real customer proof.
export const industries: IndustryData[] = [
  {
    slug: "retail",
    label: "Retail Shops",
    icon: Store,
    image: "/images/fmcg.jpg",
    tagline: "Fast checkout, accurate stock, works without internet",
    desc: "POS and inventory built for a single-location shop — simple to set up, fast at the till.",
    headline: "Run Your Shop, Even Offline",
    subtext:
      "LiteLink gives a single-location retail shop fast checkout, accurate stock counts, and basic sales/purchase tracking — all of it working with no internet connection, syncing automatically once you're back online.",
    painPoints: [
      {
        icon: AlertCircle,
        title: "The connection drops mid-sale",
        desc: "Most POS software simply stops working when the internet goes down — a real, frequent problem in Zambia and DRC.",
      },
      {
        icon: AlertCircle,
        title: "Stock counts never match the shelf",
        desc: "Manual stock tracking in a notebook or spreadsheet drifts from reality within days, making reordering a guessing game.",
      },
      {
        icon: AlertCircle,
        title: "No real picture of daily sales",
        desc: "Without a proper till system, knowing what actually sold today — and what it cost you — takes manual counting at closing time.",
      },
    ],
    solutions: [
      {
        title: "Offline-first checkout",
        desc: "Every sale is recorded locally the instant it happens and synced the moment connectivity returns — no lost sales, ever.",
      },
      {
        title: "Real-time stock on hand",
        desc: "Every sale and delivery updates inventory automatically, so what's on screen always matches what's on the shelf.",
      },
      {
        title: "Daily sales & cash reports",
        desc: "Know exactly what sold, what it cost, and what's in the till at the end of every day — no manual tallying.",
      },
    ],
    metaDesc:
      "LiteLink ERP for retail shops in Zambia & DRC — offline-first POS, real-time stock tracking, and daily sales reporting for single-location stores.",
  },
  {
    slug: "wholesale",
    label: "Wholesale & Distribution",
    icon: Warehouse,
    image: "/images/trading.jpg",
    tagline: "Multi-location stock, supplier accounts, and full finance — in one place",
    desc: "Full ERP for multi-location wholesalers and distributors — Sales, Purchase, Inventory, and Finance connected end to end.",
    headline: "One System Across Every Location",
    subtext:
      "LiteLink connects purchase orders, goods receipt, multi-location stock, sales, and full double-entry finance into a single platform — built for Zambia & DRC distributors managing more than one site or currency.",
    painPoints: [
      {
        icon: AlertCircle,
        title: "Stock spread across locations, no single view",
        desc: "Branches and warehouses tracked in separate spreadsheets mean inter-branch transfers get missed and capital sits in the wrong place.",
      },
      {
        icon: AlertCircle,
        title: "Multi-currency transactions, manual conversion",
        desc: "Trading in USD, CDF, and ZMW without proper exchange-rate tracking makes it hard to know your real margin on any given sale.",
      },
      {
        icon: AlertCircle,
        title: "New e-invoicing mandates to keep up with",
        desc: "ZRA Smart Invoice (Zambia) and DGI e-invoicing (DRC) compliance requirements add real operational burden without the right system.",
      },
    ],
    solutions: [
      {
        title: "Real-time multi-location stock",
        desc: "One inventory view across every location, with stock transfers and purchase/goods-receipt matching built in.",
      },
      {
        title: "True multi-currency accounting",
        desc: "Every transaction tracks its real exchange rate across base, local, and party currency — full double-entry bookkeeping underneath.",
      },
      {
        title: "Built-in e-invoicing compliance",
        desc: "ZRA Smart Invoice and DGI e-invoicing requirements handled as part of your normal Sales Invoice flow — not a bolt-on system.",
      },
    ],
    metaDesc:
      "LiteLink ERP for wholesale & distribution businesses in Zambia & DRC — multi-location inventory, multi-currency finance, and e-invoicing compliance.",
  },
];

export const getIndustry = (slug: string): IndustryData | undefined =>
  industries.find((i) => i.slug === slug);
