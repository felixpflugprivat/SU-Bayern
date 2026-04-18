"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.015] px-6 py-24 text-center backdrop-blur-xl"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.35),transparent_70%)] blur-3xl" />
            <div className="absolute right-[-10%] bottom-[-20%] h-[50%] w-[50%] bg-aurora-cyan/25 blur-3xl" />
            <div className="absolute inset-0 grid-lines opacity-30 mask-fade-y" />
          </div>

          <div className="mx-auto max-w-3xl">
            <h2 className="text-balance text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-tight">
              <span className="text-gradient">Das nächste Kapitel</span>{" "}
              <br className="hidden sm:block" />
              <span className="text-gradient-aurora">beginnt jetzt.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-white/60">
              Buchen Sie eine persönliche Demo — und sehen Sie, wie Ihr gesamtes
              Unternehmen in 40 Minuten in PflugGroup zuhause ist.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-4 text-[15px] font-semibold text-ink-950 shadow-glow transition hover:shadow-[0_0_100px_-10px_rgba(139,92,246,1)]"
              >
                <span className="absolute inset-0 -z-10 bg-gradient-to-r from-aurora-violet via-aurora-indigo to-aurora-cyan opacity-0 transition group-hover:opacity-100" />
                <span className="transition group-hover:text-white">
                  Demo vereinbaren
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="transition group-hover:translate-x-1 group-hover:text-white"
                >
                  <path
                    d="M5 12h14M13 5l7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 text-[15px] font-medium text-white/85 backdrop-blur transition hover:bg-white/[0.1]"
              >
                Mit dem Team sprechen
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-white/45">
              <span>DSGVO-konform</span>
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span>Hosting in Frankfurt & München</span>
              <span className="h-1 w-1 rounded-full bg-white/20" />
              <span>Pilot in 14 Tagen</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
