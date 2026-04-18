"use client";

import { motion } from "framer-motion";

const logos = [
  "ACME INDUSTRIES",
  "NORDLICHT AG",
  "BAUER & PARTNER",
  "STELLAR GMBH",
  "KONTINENT",
  "RHEINMETRIK",
  "FALKEN GROUP",
  "TAURUS",
];

export default function Stats() {
  return (
    <section id="stats" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-10 text-center text-xs uppercase tracking-[0.22em] text-white/40"
        >
          Das Betriebssystem für führende Unternehmen in Europa
        </motion.p>

        <div className="mask-fade-edges relative overflow-hidden">
          <div className="flex animate-marquee gap-14 whitespace-nowrap opacity-70">
            {[...logos, ...logos].map((l, i) => (
              <span
                key={i}
                className="text-lg font-semibold tracking-[0.25em] text-white/50"
              >
                {l}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { k: "99.99%", l: "Verfügbarkeit" },
            { k: "< 40ms", l: "UI Latenz" },
            { k: "28", l: "Native Module" },
            { k: "DSGVO", l: "Hosted in EU" },
          ].map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className="glass rounded-2xl px-5 py-6 text-center"
            >
              <div className="text-2xl font-semibold tracking-tight sm:text-3xl text-gradient-aurora">
                {s.k}
              </div>
              <div className="mt-1 text-xs text-white/50">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
