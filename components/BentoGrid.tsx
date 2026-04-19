"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  GraduationCap,
  Globe,
  Leaf,
  Map as MapIcon,
  Megaphone,
  Newspaper,
  Shield,
  Users,
} from "lucide-react";
import Link from "next/link";
import Reveal from "./Reveal";
import EditableText from "./editable/EditableText";
import { BEZIRKE } from "@/lib/data";

export default function BentoGrid() {
  return (
    <section id="mission" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-3xl mb-16">
            <p className="text-sm uppercase tracking-[0.2em] mb-4">
              <EditableText contentKey="mission.label" fallback="Unsere Mission" style={{ color: "#06b6d4" }} />
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              <EditableText contentKey="mission.h2a" fallback="Eine Generation," className="text-gradient" />{" "}
              <EditableText contentKey="mission.h2b" fallback="die nicht zuschaut." className="text-gradient-sunrise" />
            </h2>
            <p className="mt-6 text-lg max-w-xl">
              <EditableText contentKey="mission.sub" fallback="Sieben Bezirksverbände. Tausende Mitglieder." className="text-ink-300" />
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-12 gap-4 md:gap-5">
          {/* Bildung hero card */}
          <Reveal className="col-span-12 md:col-span-8" delay={0.05}>
            <div className="bento p-8 md:p-10 h-full">
              <div className="flex items-start justify-between gap-6">
                <div className="max-w-md">
                  <div className="flex items-center gap-2 text-xs text-ink-300 mb-4">
                    <GraduationCap className="w-3.5 h-3.5" />
                    Bildung
                  </div>
                  <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">
                    <EditableText contentKey="bento.bildung.h3" fallback="Schule, die Zukunft kann." />
                  </h3>
                  <p className="mt-4 leading-relaxed">
                    <EditableText contentKey="bento.bildung.p" fallback="Unser 12-Punkte-Plan für die Bildungspolitik." className="text-ink-300" />
                  </p>
                  <Link href="/#themen" className="inline-flex items-center gap-1 mt-6 text-sm text-white/80 hover:text-white">
                    Plan ansehen <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="hidden md:block relative w-56 h-56 shrink-0">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-violet to-bavaria-blue blur-2xl opacity-50 animate-glow" />
                  <div className="relative h-full w-full rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/[0.08] flex items-center justify-center">
                    <GraduationCap className="w-20 h-20 text-white/80" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Stats card */}
          <Reveal className="col-span-12 md:col-span-4" delay={0.1}>
            <div className="bento p-8 h-full bg-gradient-to-br from-bavaria-blue/20 to-transparent">
              <Users className="w-6 h-6 text-bavaria-sky mb-6" />
              <p className="text-5xl font-semibold tracking-tight">
                <EditableText contentKey="bento.members.value" fallback="12.400" />
                <span className="text-accent-cyan">+</span>
              </p>
              <p className="mt-2">
                <EditableText contentKey="bento.members.label" fallback="aktive Mitglieder in Bayern" className="text-ink-300" />
              </p>
              <div className="mt-8 grid grid-cols-3 gap-2">
                {[44, 60, 30, 80, 55, 70, 95].slice(0, 7).map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${v}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-md bg-gradient-to-t from-bavaria-blue to-accent-cyan"
                    style={{ minHeight: 12 }}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Voice */}
          <Reveal className="col-span-12 md:col-span-4" delay={0.15}>
            <div className="bento p-8 h-full">
              <Megaphone className="w-6 h-6 text-accent-amber mb-6" />
              <h3 className="text-2xl font-semibold tracking-tight">
                <EditableText contentKey="bento.voice.h3" fallback="Stimme, die gehört wird." />
              </h3>
              <p className="mt-3 text-sm leading-relaxed">
                <EditableText contentKey="bento.voice.p" fallback="Direkter Draht in die CSU-Fraktion." className="text-ink-300" />
              </p>
            </div>
          </Reveal>

          {/* Digital */}
          <Reveal className="col-span-12 md:col-span-4" delay={0.2}>
            <div className="bento p-8 h-full bg-gradient-to-br from-accent-violet/15 to-transparent">
              <Cpu className="w-6 h-6 text-accent-violet mb-6" />
              <h3 className="text-2xl font-semibold tracking-tight">
                <EditableText contentKey="bento.digital.h3" fallback="Digital first." />
              </h3>
              <p className="mt-3 text-sm leading-relaxed">
                <EditableText contentKey="bento.digital.p" fallback="Eigene Plattform, eigene Tools, eigene Daten." className="text-ink-300" />
              </p>
            </div>
          </Reveal>

          {/* Quote */}
          <Reveal className="col-span-12 md:col-span-4" delay={0.25}>
            <div className="bento p-8 h-full">
              <div className="flex items-center gap-2 text-xs text-ink-300 mb-3">
                <Newspaper className="w-3.5 h-3.5" /> Aktuell
              </div>
              <p className="text-lg font-medium leading-snug">
                <EditableText contentKey="bento.quote" fallback='\u201EWir wollen Schule, die nicht verwaltet, sondern bef\u00E4higt.\u201C' />
              </p>
              <p className="text-xs mt-4">
                <EditableText contentKey="bento.quote.author" fallback="— Landesvorsitzender, Pressekonferenz April 2026" className="text-ink-400" />
              </p>
            </div>
          </Reveal>

          {/* Bezirke */}
          <Reveal id="bezirke" className="col-span-12 md:col-span-8" delay={0.3}>
            <div className="bento p-8 md:p-10 h-full">
              <div className="flex items-start justify-between gap-4 mb-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-ink-300 mb-3">
                    <MapIcon className="w-3.5 h-3.5" /> Bezirksverbände
                  </div>
                  <h3 className="text-3xl font-semibold tracking-tight">
                    <EditableText contentKey="bento.bezirke.h3" fallback="Sieben Bezirke. Eine Bewegung." />
                  </h3>
                </div>
                <Link href="/join" className="btn-ghost text-xs">
                  Beitreten
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {BEZIRKE.map((b, i) => (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.6 }}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 hover:bg-white/[0.06] transition-colors"
                  >
                    <div
                      className="w-8 h-8 rounded-lg mb-3"
                      style={{ background: `linear-gradient(135deg, ${b.color}, ${b.color}88)`, boxShadow: `0 8px 24px -8px ${b.color}80` }}
                    />
                    <p className="text-sm font-medium">{b.name}</p>
                    <p className="text-xs text-ink-400 mt-0.5">{b.capital}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ThemenSection() {
  const themes = [
    { icon: GraduationCap, label: "Bildung", color: "from-bavaria-blue to-accent-cyan" },
    { icon: Cpu, label: "Digital", color: "from-accent-violet to-accent-rose" },
    { icon: Leaf, label: "Umwelt", color: "from-emerald-500 to-accent-cyan" },
    { icon: Shield, label: "Sicherheit", color: "from-ink-200 to-ink-500" },
    { icon: Globe, label: "Europa", color: "from-bavaria-sky to-bavaria-blue" },
    { icon: Users, label: "Soziales", color: "from-accent-amber to-accent-rose" },
  ];
  return (
    <section id="themen" className="relative py-32 px-6 border-t border-white/[0.04]">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-16 text-center">
            <p className="text-sm uppercase tracking-[0.2em] mb-4">
              <EditableText contentKey="themen.label" fallback="Themen" style={{ color: "#f59e0b" }} />
            </p>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              <EditableText contentKey="themen.h2" fallback="Wofür wir stehen." className="text-gradient" />
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {themes.map((t, i) => (
            <Reveal key={t.label} delay={i * 0.06}>
              <div className="bento aspect-square p-5 flex flex-col justify-between group">
                <div className={`inline-flex w-10 h-10 rounded-xl items-center justify-center bg-gradient-to-br ${t.color} shadow-lg`}>
                  <t.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-base font-medium">{t.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="relative py-32 px-6 border-t border-white/[0.04]">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="bento p-12 md:p-20 text-center bg-gradient-to-br from-bavaria-blue/15 via-accent-violet/10 to-transparent">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              <EditableText contentKey="cta.h2" fallback="Bereit, etwas zu bewegen?" className="text-gradient" />
            </h2>
            <p className="mt-6 text-lg max-w-xl mx-auto">
              <EditableText contentKey="cta.sub" fallback="In unter zwei Minuten Mitglied werden." className="text-ink-300" />
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/join" className="btn-bavaria">
                <EditableText contentKey="cta.btn1" fallback="Mitgliedschaft konfigurieren" />
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="#mission" className="btn-ghost">
                <EditableText contentKey="cta.btn2" fallback="Mehr lesen" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
      <footer className="mt-20 text-center text-xs">
        <EditableText contentKey="footer.text" fallback="© 2026 Schüler Union Bayern · Landesgeschäftsstelle München" className="text-ink-400" />
      </footer>
    </section>
  );
}
