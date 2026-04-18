"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "./Section";
import Tilt3D from "./Tilt3D";

function BentoCard({
  className = "",
  children,
  delay = 0,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      style={{ perspective: 1400 }}
    >
      <Tilt3D
        intensity={5}
        glare
        className="group relative h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-gradient-to-b from-white/[0.04] to-white/[0.015] p-6 backdrop-blur-xl transition hover:border-white/20"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100">
          <div className="absolute -top-1/2 left-1/2 h-[140%] w-[140%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(139,92,246,0.25),transparent)]" />
        </div>
        <div className="relative h-full">{children}</div>
      </Tilt3D>
    </motion.div>
  );
}

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Das Ökosystem"
          title={
            <>
              Ein System.{" "}
              <span className="text-gradient-aurora">
                Unendliche Möglichkeiten.
              </span>
            </>
          }
          subtitle="Vergessen Sie Silos, Schnittstellen und Altsysteme. PflugGroup bringt jeden Prozess, jede Abteilung und jede Datei in einen einzigen, fließenden Workflow."
        />

        <div className="mt-16 grid grid-cols-12 gap-4">
          {/* Big card - Unified ERP */}
          <BentoCard className="col-span-12 md:col-span-8 lg:row-span-2">
            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-aurora-violet/10 px-3 py-1 text-[11px] text-aurora-violet">
                    <span className="h-1.5 w-1.5 rounded-full bg-aurora-violet" />
                    ERP Core
                  </div>
                  <h3 className="max-w-md text-2xl font-semibold tracking-tight sm:text-3xl">
                    Tiefe trifft Ruhe.
                  </h3>
                  <p className="mt-2 max-w-md text-[15px] text-white/60">
                    Die komplette Tiefe eines Enterprise-ERP — in einer
                    Oberfläche, in die sich Teams verlieben. Keine Schulungen.
                    Kein Chaos. Nur Fluss.
                  </p>
                </div>
              </div>

              <div className="relative mt-6 flex-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-950/70">
                <div className="absolute inset-0 grid-lines opacity-40" />
                <div className="relative grid h-full grid-cols-5 gap-3 p-5">
                  {[
                    "Finance",
                    "Sales",
                    "CRM",
                    "HR",
                    "Production",
                    "Warehouse",
                    "Docs",
                    "BI",
                    "Mail",
                    "Projects",
                  ].map((m, i) => (
                    <motion.div
                      key={m}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.6 }}
                      className="glass rounded-xl px-2.5 py-3 text-center text-[11px] font-medium text-white/80"
                    >
                      <span className="block">{m}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-x-6 bottom-5 flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900/80 px-3 py-2 backdrop-blur-xl">
                  <span className="h-2 w-2 rounded-full bg-aurora-cyan" />
                  <span className="text-[11px] text-white/70">
                    Alle Module sprechen dieselbe Sprache. Dasselbe Datenmodell.
                    Derselbe Klick.
                  </span>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Intuitive UI */}
          <BentoCard className="col-span-12 md:col-span-4" delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-aurora-cyan/10 px-3 py-1 text-[11px] text-aurora-cyan">
                  Design
                </div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Intuitiv vom ersten Klick.
                </h3>
                <p className="mt-2 text-[14px] text-white/60">
                  Jede Interaktion in unter 40 ms. Jede Geste ergibt Sinn.
                </p>
              </div>
              <div className="relative h-28 overflow-hidden rounded-2xl border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-aurora-violet/30 via-aurora-indigo/20 to-aurora-cyan/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="glass rounded-xl px-4 py-2 text-[12px] font-medium">
                    ⌘K   Alles finden.
                  </div>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Automations */}
          <BentoCard className="col-span-12 md:col-span-4" delay={0.1}>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-aurora-fuchsia/10 px-3 py-1 text-[11px] text-aurora-fuchsia">
              KI & Automation
            </div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Ein Copilot für Ihr gesamtes Unternehmen.
            </h3>
            <p className="mt-2 text-[14px] text-white/60">
              Prognosen. Buchungen. Reports. Automatisch, auditierbar,
              DSGVO-konform.
            </p>
            <div className="mt-4 space-y-2">
              {[
                "Rechnung erstellen & buchen",
                "Angebot aus Lead ziehen",
                "Bericht für Aufsichtsrat",
              ].map((t) => (
                <div
                  key={t}
                  className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-[12px] text-white/75"
                >
                  <span>{t}</span>
                  <span className="text-[10px] text-aurora-cyan">ok</span>
                </div>
              ))}
            </div>
          </BentoCard>

          {/* Security */}
          <BentoCard className="col-span-12 md:col-span-4" delay={0.15}>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-aurora-gold/10 px-3 py-1 text-[11px] text-aurora-gold">
              Sicherheit
            </div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Made in Germany. Hosted in EU.
            </h3>
            <p className="mt-2 text-[14px] text-white/60">
              Ende-zu-Ende verschlüsselt. ISO 27001. BSI C5. Ohne Wenn und Aber.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["ISO 27001", "C5", "DSGVO", "SOC 2", "TISAX"].map((b) => (
                <span
                  key={b}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] text-white/70"
                >
                  {b}
                </span>
              ))}
            </div>
          </BentoCard>

          {/* Realtime */}
          <BentoCard className="col-span-12 md:col-span-4" delay={0.2}>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-aurora-indigo/10 px-3 py-1 text-[11px] text-aurora-indigo">
              Realtime
            </div>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Ein lebendes Unternehmen. In Echtzeit.
            </h3>
            <p className="mt-2 text-[14px] text-white/60">
              Daten aktualisieren sich während Sie lesen. Entscheidungen, bevor
              der Markt es weiß.
            </p>
            <div className="mt-4 h-24 overflow-hidden rounded-xl border border-white/10 bg-ink-950/70 p-3">
              <svg viewBox="0 0 200 60" className="h-full w-full">
                <defs>
                  <linearGradient id="l2" x1="0" x2="1">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 45 Q 25 10 50 30 T 100 25 T 150 15 T 200 28"
                  fill="none"
                  stroke="url(#l2)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </BentoCard>

          {/* Legacy vs PflugGroup */}
          <BentoCard className="col-span-12 md:col-span-8" delay={0.25}>
            <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <div className="mb-2 text-xs uppercase tracking-[0.18em] text-white/40">
                  Legacy-Welt
                </div>
                <ul className="space-y-2 text-[14px] text-white/50">
                  {[
                    "12 Tabs. 4 Systeme. 0 Übersicht.",
                    "CSV-Exporte als Schnittstelle.",
                    "Schulungen für jede Funktion.",
                    "UI aus dem letzten Jahrzehnt.",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/30" />
                      <span className="line-through decoration-white/20">
                        {t}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-violet/10 via-aurora-indigo/10 to-aurora-cyan/10 p-4">
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
                  PflugGroup
                </div>
                <ul className="space-y-2 text-[14px] text-white/90">
                  {[
                    "Ein Fenster. Ein Datenmodell.",
                    "Native Integration, keine Brücken.",
                    "Onboarding in Stunden, nicht Wochen.",
                    "UI, die man tatsächlich benutzen will.",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-cyan" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
