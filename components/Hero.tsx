"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import AppMockup from "./AppMockup";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
    mass: 0.6,
  });
  const rotateX = useTransform(smooth, [0, 1], [22, -2]);
  const rotateZ = useTransform(smooth, [0, 1], [0, -1.5]);
  const scale = useTransform(smooth, [0, 1], [0.94, 1.04]);
  const y = useTransform(smooth, [0, 1], [60, -120]);
  const opacity = useTransform(smooth, [0, 0.85], [1, 0.55]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32"
    >
      {/* Aurora stack */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[90vh] w-[120vw] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.35)_0%,rgba(99,102,241,0.12)_40%,transparent_70%)] blur-3xl" />
        <div className="absolute bottom-[-20%] left-[10%] h-[50vh] w-[50vw] rounded-full bg-aurora-cyan/20 blur-[120px]" />
        <div className="absolute right-[-5%] top-[20%] h-[40vh] w-[35vw] rounded-full bg-aurora-fuchsia/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          <motion.div
            variants={fadeUp}
            custom={0}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/70 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-aurora-cyan/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
            </span>
            Jetzt live — PflugOS 1.0 „Aurora"
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="max-w-5xl text-balance text-[clamp(2.75rem,7vw,6.25rem)] font-semibold leading-[0.95] tracking-tight"
          >
            <span className="text-gradient">Die Enterprise-Revolution.</span>
            <br />
            <span className="text-gradient-aurora">Alles in einem.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-7 max-w-2xl text-balance text-lg text-white/60 sm:text-xl"
          >
            Ein Betriebssystem. Eine integrierte Suite. Ein ERP. PflugGroup
            vereint jedes Werkzeug, jeden Prozess und jede Entscheidung in einem
            einzigen, fließenden Ökosystem.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-ink-950 shadow-glow transition hover:shadow-[0_0_80px_-10px_rgba(139,92,246,0.9)]"
            >
              <span className="absolute inset-0 -z-10 bg-gradient-to-r from-aurora-violet via-aurora-indigo to-aurora-cyan opacity-0 transition group-hover:opacity-100" />
              <span className="transition group-hover:text-white">
                Demo anfordern
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                className="translate-x-0 transition group-hover:translate-x-1 group-hover:text-white"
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
              href="#ecosystem"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3.5 text-[15px] font-medium text-white/85 backdrop-blur transition hover:bg-white/[0.08]"
            >
              Ökosystem erkunden
              <span className="text-white/40">→</span>
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={4}
            className="mt-6 text-xs uppercase tracking-[0.18em] text-white/30"
          >
            Vertraut von Mittelstand · Konzernen · Hidden Champions
          </motion.p>
        </motion.div>

        {/* Floating 3D Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: 1600 }}
          className="relative mx-auto mt-20 max-w-6xl"
        >
          <div className="absolute inset-x-10 -bottom-10 -top-10 -z-10 rounded-[36px] bg-gradient-to-b from-aurora-violet/30 via-aurora-indigo/20 to-transparent blur-3xl" />
          <motion.div
            style={{
              rotateX,
              rotateZ,
              scale,
              y,
              opacity,
              transformStyle: "preserve-3d",
              transformOrigin: "center top",
            }}
            className="will-change-transform"
          >
            <div className="animate-float">
              <AppMockup />
            </div>
          </motion.div>
          <div className="absolute -bottom-10 left-1/2 h-16 w-[80%] -translate-x-1/2 rounded-[100%] bg-aurora-violet/30 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
