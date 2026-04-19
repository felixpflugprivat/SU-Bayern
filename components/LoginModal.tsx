"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Lock, Mail, Sparkles, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";

export default function LoginModal() {
  const { loginModalOpen, setLoginModalOpen, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!loginModalOpen) {
      setError(null);
      setEmail("");
      setPassword("");
    }
  }, [loginModalOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLoginModalOpen(false);
    };
    if (loginModalOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [loginModalOpen, setLoginModalOpen]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Anmeldung fehlgeschlagen.");
      return;
    }
    setLoginModalOpen(false);
    if (email.trim().toLowerCase() === "buero@su-bayern.de") {
      router.push("/admin");
    } else {
      router.push("/members");
    }
  }

  return (
    <AnimatePresence>
      {loginModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-xl"
            onClick={() => setLoginModalOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 24, stiffness: 280 }}
            className="relative w-full max-w-md glass-strong rounded-3xl p-8 shadow-2xl"
          >
            <button
              onClick={() => setLoginModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-ink-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Schließen"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-bavaria-blue to-accent-violet mb-4 shadow-[0_0_32px_-4px_rgba(124,58,237,0.6)]">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">Willkommen zurück</h2>
              <p className="text-ink-400 text-sm mt-1">
                Melde dich in deinem SU-Bayern-Konto an.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <label className="block">
                <span className="sr-only">E-Mail</span>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-Mail"
                    className="input-apple pl-10"
                  />
                </div>
              </label>
              <label className="block">
                <span className="sr-only">Passwort</span>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
                  <input
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Passwort"
                    className="input-apple pl-10"
                  />
                </div>
              </label>

              {error && (
                <p className="text-sm text-accent-rose bg-accent-rose/10 border border-accent-rose/20 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-bavaria w-full mt-2 disabled:opacity-60"
              >
                {loading ? "Wird geprüft …" : "Anmelden"}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-white/[0.06] text-xs text-ink-400 text-center">
              Demo-Login Admin: <span className="text-ink-200">buero@su-bayern.de</span> ·{" "}
              <span className="text-ink-200">admin123</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
