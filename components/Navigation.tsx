"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  LogIn,
  LogOut,
  Menu,
  Shield,
  User as UserIcon,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import LoginModal from "./LoginModal";

const NAV_ITEMS = [
  { href: "/", label: "Start" },
  { href: "/#mission", label: "Mission" },
  { href: "/#bezirke", label: "Bezirke" },
  { href: "/#themen", label: "Themen" },
  { href: "/join", label: "Mitgliedschaft" },
];

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, setLoginModalOpen } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 backdrop-blur-2xl ${
          scrolled
            ? "bg-black/60 border-b border-white/[0.06]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight"
            aria-label="SU Bayern Startseite"
          >
            <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-bavaria-blue to-accent-violet shadow-[0_0_24px_-4px_rgba(124,58,237,0.6)]">
              <span className="text-[10px] font-black text-white">SU</span>
            </span>
            <span className="hidden sm:block text-ink-100">Schüler Union Bayern</span>
          </Link>

          <ul className="hidden md:flex items-center gap-1 text-[13px] text-ink-200">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    pathname === item.href
                      ? "text-white bg-white/[0.06]"
                      : "hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] transition-all"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Admin
                  </Link>
                )}
                {user.role === "member" && (
                  <Link
                    href="/members"
                    className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] transition-all"
                  >
                    <UserIcon className="w-3.5 h-3.5" />
                    Mein Bereich
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full text-ink-300 hover:text-white transition-colors"
                  aria-label="Abmelden"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Abmelden
                </button>
              </>
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-full bg-white text-black hover:bg-ink-100 transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                Anmelden
              </button>
            )}
          </div>

          <button
            className="md:hidden text-ink-100 p-2 -mr-2"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Menü öffnen"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-black/80 backdrop-blur-2xl border-t border-white/[0.06]"
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-2.5 text-ink-100"
                  >
                    {item.label}
                    <ChevronRight className="w-4 h-4 text-ink-400" />
                  </Link>
                ))}
                <div className="h-px bg-white/[0.08] my-2" />
                {user ? (
                  <>
                    {user.role === "admin" && (
                      <Link href="/admin" onClick={() => setMobileOpen(false)} className="py-2.5 text-ink-100">
                        Admin Dashboard
                      </Link>
                    )}
                    {user.role === "member" && (
                      <Link href="/members" onClick={() => setMobileOpen(false)} className="py-2.5 text-ink-100">
                        Mein Bereich
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setMobileOpen(false);
                      }}
                      className="py-2.5 text-ink-300 text-left"
                    >
                      Abmelden
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setLoginModalOpen(true);
                    }}
                    className="py-2.5 text-white text-left"
                  >
                    Anmelden
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <LoginModal />
    </>
  );
}
