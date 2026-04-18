"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Ökosystem", href: "#ecosystem" },
  { label: "OS & Office", href: "#os" },
  { label: "Branchen", href: "#modules" },
  { label: "Kunden", href: "#stats" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
          scrolled
            ? "glass-strong shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]"
            : "border border-transparent bg-transparent"
        }`}
      >
        <a href="#" className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-violet via-aurora-indigo to-aurora-cyan shadow-glow">
            <span className="absolute inset-[2px] rounded-[10px] bg-ink-950/70 backdrop-blur-sm" />
            <span className="relative text-sm font-black tracking-tight text-white">
              P
            </span>
          </span>
          <span className="text-[15px] font-semibold tracking-tight">
            PflugGroup
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-full px-3.5 py-2 text-sm text-white/70 transition hover:text-white sm:block"
          >
            Login
          </a>
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-1 overflow-hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-950 transition hover:bg-white/90"
          >
            Demo anfragen
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              className="translate-x-0 transition group-hover:translate-x-0.5"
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
        </div>
      </nav>
    </motion.header>
  );
}
