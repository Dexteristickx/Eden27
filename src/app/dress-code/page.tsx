"use client";

import { motion } from "framer-motion";
import { Palette, PhoneCall, CalendarDays, Shirt } from "lucide-react";
import { siteConfig } from "@/config/site-config";

export default function DressCode() {
  return (
    <div className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">
            Dress Code &amp; Color Palette
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            We can&apos;t wait to see you looking radiant! The official color code for{" "}
            <strong>#Eden&apos;27</strong> on February 20, 2027 is{" "}
            <strong>White and Green</strong>.
          </p>
        </motion.div>

        <div className="grid gap-10">
          {/* Official Color Code Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-6">
              <Palette className="w-7 h-7 text-primary" />
              <h2 className="text-3xl font-serif text-foreground">
                Color of the Day: White &amp; Green
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-foreground/10">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-foreground/20 shadow-inner shrink-0" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Crisp White
                  </h3>
                  <p className="text-sm text-foreground/70">
                    Pure white, ivory, or cream accents for a timeless editorial look.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/80 p-5 rounded-2xl border border-foreground/10">
                <div className="w-14 h-14 rounded-full bg-[#155e3b] border-2 border-white shadow-md shrink-0" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Rich Green
                  </h3>
                  <p className="text-sm text-foreground/70">
                    Emerald or forest green touches across Aso-Oke, gele, fila, or evening wear.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-background/70 p-6 rounded-2xl border border-foreground/10 space-y-3">
                <h3 className="text-xl font-serif font-semibold flex items-center gap-2 text-foreground">
                  <CalendarDays className="w-5 h-5 text-primary" />
                  Traditional Wedding (9:00 AM)
                </h3>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  <strong>Attire:</strong> Elegant Nigerian traditional attire in{" "}
                  <strong>White &amp; Green</strong> (Lace, Ankara, Agbada, or Kaftan with green gele/fila).
                </p>
              </div>

              <div className="bg-background/70 p-6 rounded-2xl border border-foreground/10 space-y-3">
                <h3 className="text-xl font-serif font-semibold flex items-center gap-2 text-foreground">
                  <Shirt className="w-5 h-5 text-primary" />
                  Church &amp; Reception (11:00 AM)
                </h3>
                <p className="text-foreground/80 text-sm leading-relaxed">
                  <strong>Attire:</strong> Formal gowns, chic cocktail dresses, tailored suits, or elevated native wear in{" "}
                  <strong>White &amp; Green</strong>.
                </p>
              </div>
            </div>
          </motion.div>

          {/* R.S.V.P. & Dress Code Inquiries */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 shadow-xl relative overflow-hidden"
          >
            <h2 className="text-2xl font-serif text-foreground mb-4 flex items-center gap-3">
              <PhoneCall className="w-6 h-6 text-primary" />
              R.S.V.P. &amp; Attire Inquiries
            </h2>
            <p className="text-foreground/80 mb-6 text-sm">
              For questions about the dress code, seating, or directions to Seliat Hall, please reach out to any of our R.S.V.P. coordinators:
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {siteConfig.rsvpContacts.map((c) => (
                <a
                  key={c.name}
                  href={`tel:${c.phone.replace(/\s+/g, "")}`}
                  className="bg-background/80 hover:bg-white p-4 rounded-2xl border border-foreground/10 transition-colors text-center"
                >
                  <p className="font-serif text-lg font-semibold text-foreground">
                    {c.name}
                  </p>
                  <p className="text-primary font-mono text-sm mt-1">
                    {c.phone}
                  </p>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
