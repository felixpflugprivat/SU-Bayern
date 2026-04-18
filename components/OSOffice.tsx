"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeader } from "./Section";

const apps = [
  {
    name: "Pflug Pages",
    desc: "Dokumente, die mit Ihrem Unternehmen mitdenken.",
    color: "from-aurora-violet to-aurora-indigo",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
          stroke="white"
          strokeWidth="1.4"
        />
        <path d="M8 11h8M8 15h8M8 19h5" stroke="white" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: "Pflug Sheets",
    desc: "Tabellen mit nativem Zugriff auf Ihr ERP.",
    color: "from-emerald-400 to-aurora-cyan",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="4"
          y="4"
          width="16"
          height="16"
          rx="2"
          stroke="white"
          strokeWidth="1.4"
        />
        <path
          d="M4 9h16M4 14h16M9 4v16M15 4v16"
          stroke="white"
          strokeWidth="1.2"
        />
      </svg>
    ),
  },
  {
    name: "Pflug Decks",
    desc: "Präsentationen aus Live-Daten — in Sekunden.",
    color: "from-orange-400 to-aurora-fuchsia",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="5"
          width="18"
          height="12"
          rx="2"
          stroke="white"
          strokeWidth="1.4"
        />
        <path d="M9 21h6M12 17v4" stroke="white" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: "Pflug Spaces",
    desc: "Teamräume, die ein ganzes Unternehmen vernetzen.",
    color: "from-aurora-indigo to-aurora-cyan",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 7h10a4 4 0 0 1 0 8H4zM20 13h-6a4 4 0 0 0 0 8h6z"
          stroke="white"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
];

export default function OSOffice() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -10]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.98]);

  return (
    <section ref={ref} id="os" className="relative py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[20%] top-[30%] h-[40vh] w-[50vw] bg-aurora-indigo/15 blur-3xl" />
        <div className="absolute right-[10%] bottom-[10%] h-[40vh] w-[50vw] bg-aurora-fuchsia/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Betriebssystem & Suite"
          title={
            <>
              Keine Insellösungen mehr.{" "}
              <span className="text-gradient-aurora">Ein System für alles.</span>
            </>
          }
          subtitle="PflugOS ist ein vollständiges Betriebssystem für Unternehmens-PCs — mit nativ integrierter Suite. Dokumente, Tabellen, Präsentationen und Teamräume sind kein Add-On. Sie sind das ERP."
        />

        {/* 3D Desktop mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1800 }}
          className="relative mx-auto mt-16 max-w-6xl"
        >
          <div className="absolute -inset-10 -z-10 rounded-[40px] bg-gradient-to-b from-aurora-indigo/25 via-aurora-violet/15 to-transparent blur-3xl" />

          <motion.div
            style={{
              rotateX,
              rotateZ,
              scale,
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
            }}
            className="will-change-transform"
          >
            <div className="overflow-hidden rounded-[28px] border border-white/10 bg-ink-900/60 p-1 backdrop-blur-xl shadow-inner-card">
              <div className="relative h-[520px] overflow-hidden rounded-[24px] border border-white/[0.06] bg-[radial-gradient(120%_80%_at_50%_0%,rgba(99,102,241,0.25),transparent_50%),linear-gradient(180deg,#0a0a0c_0%,#050507_100%)]">
                {/* Menu bar */}
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-ink-950/60 px-5 py-2.5 backdrop-blur">
                  <div className="flex items-center gap-4 text-[12px] text-white/70">
                    <span className="flex items-center gap-2 font-semibold">
                      <span className="h-3 w-3 rounded-[6px] bg-gradient-to-br from-aurora-violet to-aurora-cyan" />
                      PflugOS
                    </span>
                    <span className="text-white/40">Ablage</span>
                    <span className="text-white/40">Bearbeiten</span>
                    <span className="text-white/40">Ansicht</span>
                    <span className="text-white/40">Fenster</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-white/50">
                    <span>⌘K Spotlight</span>
                    <span className="h-3 w-3 rounded-full bg-aurora-cyan/80" />
                    <span>09:41</span>
                  </div>
                </div>

                {/* Floating windows */}
                <div className="relative h-[calc(100%-40px)]">
                  {/* Sheets window */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.9 }}
                    style={{ transform: "translateZ(40px)" }}
                    className="absolute left-[4%] top-[10%] w-[52%] -rotate-[1.2deg] overflow-hidden rounded-2xl border border-white/10 glass-strong shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
                  >
                    <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[11px] text-white/60">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-2">Budget_Q4.pflug</span>
                    </div>
                    <div className="p-3">
                      <div className="grid grid-cols-6 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/5 text-[10px]">
                        {Array.from({ length: 36 }).map((_, i) => {
                          const isHeader = i < 6;
                          const isTotal = i >= 30;
                          const val =
                            i === 8
                              ? "€ 24.8M"
                              : i === 9
                                ? "+8.1%"
                                : i === 14
                                  ? "€ 18.3M"
                                  : i === 15
                                    ? "+3.2%"
                                    : i === 20
                                      ? "€ 6.5M"
                                      : i === 21
                                        ? "+12.4%"
                                        : "";
                          return (
                            <div
                              key={i}
                              className={`h-7 px-2 ${
                                isHeader
                                  ? "bg-white/8 font-semibold text-white/80"
                                  : isTotal
                                    ? "bg-aurora-violet/10 text-aurora-violet"
                                    : "bg-ink-900/60 text-white/60"
                              } flex items-center`}
                            >
                              {isHeader
                                ? ["Q", "Plan", "Ist", "Δ", "Forecast", "AI"][i]
                                : val || `· · ·`}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>

                  {/* Pages window */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35, duration: 0.9 }}
                    style={{ transform: "translateZ(70px)" }}
                    className="absolute right-[6%] top-[18%] w-[40%] rotate-[1.4deg] overflow-hidden rounded-2xl border border-white/10 glass-strong shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
                  >
                    <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2 text-[11px] text-white/60">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                      <span className="ml-2">Strategie_2026.pflug</span>
                    </div>
                    <div className="space-y-2 p-4 text-[11px] text-white/70">
                      <div className="h-3 w-2/3 rounded bg-white/70" />
                      <div className="h-2 w-full rounded bg-white/15" />
                      <div className="h-2 w-5/6 rounded bg-white/15" />
                      <div className="h-2 w-4/6 rounded bg-white/15" />
                      <div className="mt-3 rounded-lg border border-white/10 bg-aurora-violet/10 p-2 text-[10px] text-white/80">
                        <span className="text-aurora-violet">Copilot:</span>{" "}
                        „Soll ich die Umsatzgrafik aus Budget_Q4 einbetten?"
                      </div>
                    </div>
                  </motion.div>

                  {/* Spaces window */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.9 }}
                    style={{ transform: "translateZ(90px)" }}
                    className="absolute bottom-[8%] left-[28%] w-[46%] -rotate-[0.6deg] overflow-hidden rounded-2xl border border-white/10 glass-strong shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[11px] text-white/60">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                        <span className="ml-2">Space · Finance Team</span>
                      </div>
                      <span className="text-aurora-cyan">● live · 8</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 p-4 text-[11px]">
                      {["Budget Q4", "Forecast 2026", "Audit Pack"].map((t) => (
                        <div
                          key={t}
                          className="rounded-lg border border-white/10 bg-white/[0.04] p-3"
                        >
                          <div className="mb-6 h-12 rounded bg-gradient-to-br from-aurora-violet/30 to-aurora-cyan/20" />
                          <div className="font-medium text-white/80">{t}</div>
                          <div className="text-white/40">aktualisiert · jetzt</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Dock */}
                  <div
                    style={{ transform: "translateZ(120px)" }}
                    className="absolute inset-x-0 bottom-3 flex justify-center"
                  >
                    <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-ink-900/70 px-3 py-2 backdrop-blur-xl">
                      {apps.map((a) => (
                        <div
                          key={a.name}
                          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} shadow-lg`}
                        >
                          {a.icon}
                        </div>
                      ))}
                      <span className="mx-1 h-8 w-px bg-white/10" />
                      {["Mail", "Finder", "AI"].map((n) => (
                        <div
                          key={n}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[10px] text-white/70"
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature row */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-4">
          {apps.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 transition"
            >
              <div
                className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${a.color} shadow-lg`}
              >
                {a.icon}
              </div>
              <div className="text-[15px] font-semibold">{a.name}</div>
              <div className="text-[12px] text-white/50">{a.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
