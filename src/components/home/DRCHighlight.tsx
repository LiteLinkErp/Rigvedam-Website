import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, WifiOff, ShieldCheck, Coins, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

const highlights = [
  { icon: WifiOff, text: "Offline-first — keeps working when connectivity drops, syncs automatically after" },
  { icon: Coins, text: "Multi-currency — USD, CDF, and ZMW, with real exchange-rate tracking" },
  { icon: ShieldCheck, text: "ZRA Smart Invoice (Zambia) and DGI e-invoicing (DRC) compliance" },
  { icon: MessageCircle, text: "WhatsApp-first support — talk to a real person, not a ticket queue" },
];

export const DRCHighlight = () => (
  <section
    className="py-20 md:py-28"
    style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #312e81 100%)" }}
  >
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-14 items-center">
        <ScrollReveal direction="left">
          <p className="text-sm font-semibold text-[#F59E0B] mb-4 uppercase tracking-wider">Zambia & DRC</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
            Built For This Market,
            <br />Not Adapted To It
          </h2>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            LiteLink ERP was designed from the start for Zambia and DRC's retail and wholesale
            businesses — unreliable connectivity, multi-currency transactions, and the new
            e-invoicing mandates in both countries, handled as first-class features, not
            afterthoughts.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-flex">
            <Link
              to="/drc"
              className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold px-6 py-3 rounded-full transition-colors shadow-lg text-sm"
            >
              Learn about Zambia & DRC <ArrowRight size={16} />
            </Link>
          </motion.div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="rounded-2xl border border-white/15 bg-white/8 p-7 backdrop-blur-sm">
            <h3 className="text-white font-semibold text-lg mb-6">What's built in</h3>
            <StaggerContainer className="space-y-4">
              {highlights.map((h) => (
                <StaggerItem key={h.text}>
                  <motion.div
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="flex items-start gap-4"
                  >
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 5, transition: { duration: 0.2 } }}
                      className="h-9 w-9 rounded-lg bg-[#F59E0B]/20 text-[#F59E0B] flex items-center justify-center shrink-0"
                    >
                      <h.icon size={16} />
                    </motion.div>
                    <p className="text-white/80 text-sm leading-relaxed pt-1.5">{h.text}</p>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <div className="mt-7 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={16} className="text-green-400 mt-0.5 shrink-0" />
                <p className="text-white/60 text-xs leading-relaxed">
                  By Rigvedam Innovations — serving Zambia & DRC.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);
