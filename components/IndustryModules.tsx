"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./Section";

const industries = [
  {
    key: "manufacturing",
    name: "Fertigung",
    tagline: "Shopfloor bis Boardroom.",
    desc: "MES, Qualitätsmanagement, Wartung und ERP laufen auf einem Kernel. Maschinen-Telemetrie landet direkt in den Finanzreports.",
    kpis: ["OEE +18%", "Durchlaufzeit −24%", "Ausschuss −31%"],
    accent: "from-aurora-violet to-aurora-indigo",
  },
  {
    key: "retail",
    name: "Handel & E-Commerce",
    tagline: "Omnichannel, ohne Flickwerk.",
    desc: "POS, Lager, Shop, Marketing und Buchhaltung teilen eine einzige Wahrheit. Retouren rechnen sich in Sekunden ab.",
    kpis: ["Conversion +12%", "Out-of-Stock −40%", "Forecast 98%"],
    accent: "from-aurora-cyan to-aurora-fuchsia",
  },
  {
    key: "finance",
    name: "Finance",
    tagline: "Audit-ready. Jede Sekunde.",
    desc: "Konzernkonsolidierung, IFRS, HGB, Echtzeit-Treasury. Wirtschaftsprüfer lieben es. Ihr CFO auch.",
    kpis: ["Close in 2 Tagen", "100% revisionssicher", "0 Medienbrüche"],
    accent: "from-aurora-gold to-orange-400",
  },
  {
    key: "healthcare",
    name: "Healthcare",
    tagline: "Mensch im Mittelpunkt.",
    desc: "Patienten-Management, Abrechnung, Materialwirtschaft — DSGVO-konform, KRITIS-ready, auditierbar.",
    kpis: ["Dokuzeit −45%", "Fehlerquote −62%", "NPS +22"],
    accent: "from-emerald-400 to-aurora-cyan",
  },
  {
    key: "construction",
    name: "Bau & Immobilien",
    tagline: "Vom Aufmaß bis zur Übergabe.",
    desc: "Projekt-Controlling, AVA, BIM-Import, Bautagebuch. Alles, was Sie heute in 7 Tools machen, in einem.",
    kpis: ["Margen +9%", "Nachtrags-Tracking", "BIM-Import"],
    accent: "from-indigo-400 to-aurora-violet",
  },
  {
    key: "logistics",
    name: "Logistik",
    tagline: "Flotten und Fracht live.",
    desc: "TMS, WMS und Track & Trace nativ verbunden. Disposition per natürlicher Sprache.",
    kpis: ["Leerfahrten −28%", "Live-ETA", "CO₂-Report"],
    accent: "from-aurora-indigo to-aurora-cyan",
  },
];

export default function IndustryModules() {
  const [active, setActive] = useState(industries[0].key);
  const current =
    industries.find((i) => i.key === active) ?? industries[0];

  return (
    <section id="modules" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Branchen-Module"
          title={
            <>
              Plug-and-play. <span className="text-gradient-aurora">Perfekt passend.</span>
            </>
          }
          subtitle="Spezialisierte Module rasten magnetisch in den ERP-Kern ein. Jeder Prozess, jede Kennzahl, jede Compliance-Anforderung — fertig konfiguriert, sofort produktiv."
        />

        <div className="mt-16 grid grid-cols-12 gap-6">
          {/* Tabs */}
          <div className="col-span-12 md:col-span-4">
            <div className="flex flex-row gap-2 overflow-x-auto md:flex-col md:overflow-visible">
              {industries.map((ind) => {
                const isActive = ind.key === active;
                return (
                  <button
                    key={ind.key}
                    onClick={() => setActive(ind.key)}
                    className={`group relative w-full shrink-0 overflow-hidden rounded-2xl border px-5 py-4 text-left transition ${
                      isActive
                        ? "border-white/20 bg-white/[0.06]"
                        : "border-white/[0.06] bg-white/[0.015] hover:border-white/10 hover:bg-white/[0.04]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tab-glow"
                        className={`absolute inset-0 -z-10 bg-gradient-to-r ${ind.accent} opacity-10`}
                      />
                    )}
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-8 w-8 rounded-lg bg-gradient-to-br ${ind.accent} opacity-90`}
                      />
                      <div>
                        <div className="text-[15px] font-semibold">
                          {ind.name}
                        </div>
                        <div className="text-[12px] text-white/50">
                          {ind.tagline}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail panel */}
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 md:col-span-8"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/50 p-8 backdrop-blur-xl">
              <div
                className={`absolute -top-1/2 left-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 bg-gradient-to-br ${current.accent} opacity-[0.18] blur-3xl`}
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="mb-3 text-xs uppercase tracking-[0.18em] text-white/40">
                    Modul · {current.name}
                  </div>
                  <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl text-gradient">
                    {current.tagline}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] text-white/65">
                    {current.desc}
                  </p>
                </div>
                <div
                  className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${current.accent} shadow-glow`}
                />
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {current.kpis.map((k) => (
                  <div
                    key={k}
                    className="glass rounded-xl px-4 py-3 text-center text-[13px] font-medium"
                  >
                    {k}
                  </div>
                ))}
              </div>

              {/* Connector */}
              <div className="mt-8 grid grid-cols-12 items-center gap-3">
                <div className="col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-[11px] uppercase tracking-widest text-white/40">
                      Modul
                    </div>
                    <div className="mt-1 text-[15px] font-semibold">
                      {current.name}-Pack
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-white/60">
                      {["Workflows", "Reports", "Masken", "API"].map((t) => (
                        <span
                          key={t}
                          className="rounded bg-white/5 px-1.5 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="col-span-2 flex items-center justify-center">
                  <div className="relative h-px w-full bg-gradient-to-r from-transparent via-aurora-cyan/60 to-transparent">
                    <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora-cyan shadow-[0_0_12px_rgba(34,211,238,0.9)] animate-pulse-slow" />
                  </div>
                </div>
                <div className="col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="text-[11px] uppercase tracking-widest text-white/40">
                      ERP Core
                    </div>
                    <div className="mt-1 text-[15px] font-semibold">
                      PflugGroup Kernel
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-white/60">
                      {["Finance", "HR", "Docs", "BI", "AI"].map((t) => (
                        <span
                          key={t}
                          className="rounded bg-white/5 px-1.5 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
