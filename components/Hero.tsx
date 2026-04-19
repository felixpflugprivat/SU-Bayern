"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import EditableText from "./editable/EditableText";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden flex items-center justify-center pt-20">
      <motion.div className="aurora" style={{ y: y2 }} />
      <div className="grid-pattern absolute inset-0 opacity-60" />

      <motion.div
        style={{ opacity, scale, y: y1 }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-ink-200 mb-8"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-cyan" />
          </span>
          <EditableText contentKey="hero.badge" fallback="Landeskongress 2026 · Anmeldung läuft" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-5xl sm:text-7xl md:text-[88px] font-semibold tracking-[-0.04em] leading-[0.95]"
        >
          <EditableText
            contentKey="hero.line1"
            fallback="Junge Politik."
            className="text-gradient"
          />
          <br />
          <EditableText
            contentKey="hero.line2"
            fallback="Bayerische Stärke."
            className="text-gradient-blue"
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          <EditableText
            contentKey="hero.sub"
            fallback="Wir sind die Schüler Union Bayern – die größte überparteiliche Schülerorganisation des Freistaats."
            className="text-ink-300"
          />
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link href="/join" className="btn-bavaria text-sm group">
            <EditableText contentKey="hero.cta1" fallback="Mitglied werden" />
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href="#mission" className="btn-ghost text-sm">
            <EditableText contentKey="hero.cta2" fallback="Mehr erfahren" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-ink-400"
        >
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
}
