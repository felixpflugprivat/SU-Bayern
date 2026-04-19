"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Cpu,
  Globe,
  GraduationCap,
  Leaf,
  Palette,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useAuth } from "@/lib/auth";
import { BEZIRKE, INTERESTS, TIERS, type BezirkId, type TierId } from "@/lib/data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  TrendingUp,
  Users,
  Leaf,
  Cpu,
  Globe,
  Shield,
  Palette,
};

const STEPS = [
  { id: 1, label: "Modell" },
  { id: 2, label: "Bezirk" },
  { id: 3, label: "Themen" },
  { id: 4, label: "Check-out" },
];

export default function JoinPage() {
  const router = useRouter();
  const { registerMember } = useAuth();
  const [step, setStep] = useState(1);
  const [tier, setTier] = useState<TierId | null>(null);
  const [bezirk, setBezirk] = useState<BezirkId | null>(null);
  const [interests, setInterests] = useState<string[]>([]);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    school: "",
    birthYear: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const canNext = useMemo(() => {
    if (step === 1) return Boolean(tier);
    if (step === 2) return Boolean(bezirk);
    if (step === 3) return interests.length >= 1;
    if (step === 4)
      return (
        form.firstName.trim() &&
        form.lastName.trim() &&
        /\S+@\S+\.\S+/.test(form.email) &&
        form.birthYear
      );
    return false;
  }, [step, tier, bezirk, interests, form]);

  function next() {
    if (step < 4) setStep((s) => s + 1);
    else handleSubmit();
  }

  function back() {
    if (step > 1) setStep((s) => s - 1);
  }

  function toggleInterest(id: string) {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleSubmit() {
    const bezirkData = BEZIRKE.find((b) => b.id === bezirk);
    registerMember({
      email: form.email,
      name: `${form.firstName} ${form.lastName}`.trim(),
      bezirk: bezirkData?.name,
    });
    setSubmitted(true);
    setTimeout(() => router.push("/members"), 2200);
  }

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6 overflow-hidden">
      <div className="aurora opacity-60" />
      <div className="grid-pattern absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-10">
          <Link
            href="/"
            className="text-sm text-ink-400 hover:text-white inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Zurück
          </Link>
          <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
            <span className="text-gradient">Konfiguriere deine Mitgliedschaft.</span>
          </h1>
          <p className="mt-3 text-ink-300 max-w-xl">
            Wie ein iPhone-Kauf: vier Schritte, glasklare Optionen, in unter zwei Minuten fertig.
          </p>
        </div>

        <Stepper step={step} onJump={(s) => s < step && setStep(s)} />

        <AnimatePresence mode="wait">
          {!submitted && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              {step === 1 && <StepTier tier={tier} setTier={setTier} />}
              {step === 2 && <StepBezirk bezirk={bezirk} setBezirk={setBezirk} />}
              {step === 3 && (
                <StepInterests interests={interests} toggle={toggleInterest} />
              )}
              {step === 4 && (
                <StepCheckout
                  form={form}
                  setForm={setForm}
                  tier={tier}
                  bezirk={bezirk}
                  interests={interests}
                />
              )}
            </motion.div>
          )}

          {submitted && <SuccessScreen key="success" />}
        </AnimatePresence>

        {!submitted && (
          <div className="mt-12 flex items-center justify-between">
            <button
              onClick={back}
              disabled={step === 1}
              className="btn-ghost text-sm disabled:opacity-30 disabled:pointer-events-none"
            >
              <ArrowLeft className="w-4 h-4" />
              Zurück
            </button>
            <button
              onClick={next}
              disabled={!canNext}
              className="btn-bavaria text-sm disabled:opacity-30 disabled:pointer-events-none"
            >
              {step === 4 ? "Bestellung bestätigen" : "Weiter"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Stepper({ step, onJump }: { step: number; onJump: (s: number) => void }) {
  return (
    <div className="flex items-center gap-2 md:gap-4 overflow-x-auto pb-2">
      {STEPS.map((s, i) => {
        const active = step === s.id;
        const done = step > s.id;
        return (
          <button
            key={s.id}
            onClick={() => onJump(s.id)}
            className={`flex items-center gap-2 text-xs md:text-sm px-3 py-1.5 rounded-full transition-all whitespace-nowrap ${
              active
                ? "bg-white text-black"
                : done
                ? "bg-white/10 text-white hover:bg-white/15"
                : "bg-white/[0.04] text-ink-400 cursor-default"
            }`}
          >
            <span
              className={`flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-semibold ${
                active
                  ? "bg-black text-white"
                  : done
                  ? "bg-white text-black"
                  : "bg-white/10 text-ink-300"
              }`}
            >
              {done ? <Check className="w-3 h-3" /> : s.id}
            </span>
            <span className="font-medium">{s.label}</span>
            {i < STEPS.length - 1 && (
              <ChevronRight className="w-3 h-3 text-ink-500 ml-1" />
            )}
          </button>
        );
      })}
    </div>
  );
}

function StepTier({
  tier,
  setTier,
}: {
  tier: TierId | null;
  setTier: (t: TierId) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
        Wähle dein Modell.
      </h2>
      <p className="text-ink-400 text-sm mb-8">
        Beide Modelle bringen dich nach vorn. Du entscheidest, wie aktiv.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {TIERS.map((t) => {
          const active = tier === t.id;
          return (
            <motion.button
              key={t.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setTier(t.id)}
              className={`text-left bento p-7 transition-all ${
                active
                  ? "border-white/40 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-[0_24px_64px_-24px_rgba(124,58,237,0.4)]"
                  : ""
              }`}
            >
              <div
                className={`inline-block w-2 h-2 rounded-full mb-5 ${
                  active ? "bg-accent-cyan animate-pulse" : "bg-white/20"
                }`}
              />
              <h3 className="text-2xl font-semibold tracking-tight">{t.name}</h3>
              <p className="text-ink-300 text-sm mt-1">{t.tagline}</p>
              <p
                className={`mt-5 text-3xl font-semibold tracking-tight bg-gradient-to-r ${t.accent} bg-clip-text text-transparent`}
              >
                {t.price}
              </p>
              <ul className="mt-6 space-y-2.5">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-ink-200">
                    <Check className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div
                className={`mt-7 h-9 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  active
                    ? "bg-white text-black"
                    : "bg-white/[0.06] text-ink-200 border border-white/10"
                }`}
              >
                {active ? "Ausgewählt" : "Auswählen"}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepBezirk({
  bezirk,
  setBezirk,
}: {
  bezirk: BezirkId | null;
  setBezirk: (b: BezirkId) => void;
}) {
  const active = BEZIRKE.find((b) => b.id === bezirk);
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
        Wähle deine Heimat.
      </h2>
      <p className="text-ink-400 text-sm mb-8">
        Dein Bezirksverband — dort findest du dein Team und deine Veranstaltungen.
      </p>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {BEZIRKE.map((b) => {
            const isActive = bezirk === b.id;
            return (
              <motion.button
                key={b.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => setBezirk(b.id)}
                className={`group relative overflow-hidden rounded-2xl p-5 text-left transition-all border ${
                  isActive
                    ? "border-white/40 bg-white/[0.06]"
                    : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <div
                  className="w-9 h-9 rounded-xl mb-4 transition-transform group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${b.color}, ${b.color}99)`,
                    boxShadow: `0 12px 32px -10px ${b.color}aa`,
                  }}
                />
                <p className="text-base font-medium">{b.name}</p>
                <p className="text-xs text-ink-400 mt-0.5">{b.capital}</p>
                {isActive && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        <div className="bento p-6 sticky top-24">
          <p className="text-xs text-ink-400 uppercase tracking-wider mb-3">Vorschau</p>
          {active ? (
            <>
              <div
                className="aspect-square w-full rounded-2xl mb-4"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${active.color}, ${active.color}33 60%, transparent 80%)`,
                }}
              />
              <p className="text-xl font-semibold">{active.name}</p>
              <p className="text-sm text-ink-400">Sitz: {active.capital}</p>
            </>
          ) : (
            <p className="text-sm text-ink-400">
              Wähle einen Bezirk, um eine Vorschau zu sehen.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function StepInterests({
  interests,
  toggle,
}: {
  interests: string[];
  toggle: (id: string) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
        Konfiguriere deine Themen.
      </h2>
      <p className="text-ink-400 text-sm mb-8">
        Wähle mindestens ein Themenfeld. Daran richten wir Inhalte und Einladungen aus.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {INTERESTS.map((i) => {
          const active = interests.includes(i.id);
          const Icon = ICON_MAP[i.icon] ?? Sparkles;
          return (
            <motion.button
              key={i.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => toggle(i.id)}
              className={`relative bento p-5 text-left transition-all ${
                active ? "border-white/40 bg-white/[0.07]" : ""
              }`}
            >
              <Icon
                className={`w-6 h-6 mb-4 transition-colors ${
                  active ? "text-accent-cyan" : "text-ink-200"
                }`}
              />
              <p className="text-sm font-medium">{i.label}</p>
              <p className="text-xs text-ink-400 mt-1 leading-snug">{i.desc}</p>
              {active && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepCheckout({
  form,
  setForm,
  tier,
  bezirk,
  interests,
}: {
  form: { firstName: string; lastName: string; email: string; school: string; birthYear: string };
  setForm: (f: typeof form) => void;
  tier: TierId | null;
  bezirk: BezirkId | null;
  interests: string[];
}) {
  const tierData = TIERS.find((t) => t.id === tier);
  const bezirkData = BEZIRKE.find((b) => b.id === bezirk);
  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-2">
          Persönliche Angaben.
        </h2>
        <p className="text-ink-400 text-sm mb-8">
          Wir behandeln deine Daten vertraulich nach DSGVO.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field
            label="Vorname"
            value={form.firstName}
            onChange={(v) => setForm({ ...form, firstName: v })}
          />
          <Field
            label="Nachname"
            value={form.lastName}
            onChange={(v) => setForm({ ...form, lastName: v })}
          />
          <Field
            label="E-Mail"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
            className="sm:col-span-2"
          />
          <Field
            label="Schule (optional)"
            value={form.school}
            onChange={(v) => setForm({ ...form, school: v })}
          />
          <Field
            label="Geburtsjahr"
            value={form.birthYear}
            onChange={(v) => setForm({ ...form, birthYear: v })}
            inputMode="numeric"
          />
        </div>
      </div>

      <aside className="bento p-6 h-fit sticky top-24">
        <p className="text-xs text-ink-400 uppercase tracking-wider mb-3">
          Deine Bestellung
        </p>
        <p className="text-2xl font-semibold tracking-tight">
          {tierData?.name ?? "—"}
        </p>
        <p
          className={`text-sm bg-gradient-to-r ${tierData?.accent ?? ""} bg-clip-text text-transparent`}
        >
          {tierData?.price}
        </p>

        <div className="mt-6 space-y-3 text-sm">
          <Row label="Bezirk" value={bezirkData?.name ?? "—"} />
          <Row label="Themen" value={interests.length ? `${interests.length} ausgewählt` : "—"} />
        </div>

        <div className="mt-6 pt-6 border-t border-white/[0.08]">
          <p className="text-xs text-ink-400">
            Mit Klick auf „Bestellung bestätigen" akzeptierst du Satzung und Datenschutz.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  className,
  type = "text",
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  className?: string;
  type?: string;
  inputMode?: "numeric" | "email" | "text";
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="block text-xs text-ink-400 mb-1.5">{label}</span>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-apple"
      />
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-ink-400">{label}</span>
      <span className="text-white text-right">{value}</span>
    </div>
  );
}

function SuccessScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="mt-16 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 220, delay: 0.2 }}
        className="inline-flex w-20 h-20 rounded-full items-center justify-center bg-gradient-to-br from-accent-cyan to-bavaria-blue shadow-[0_0_64px_-8px_rgba(91,192,235,0.6)]"
      >
        <Check className="w-9 h-9 text-white" strokeWidth={3} />
      </motion.div>
      <h2 className="mt-8 text-3xl md:text-4xl font-semibold tracking-tight">
        <span className="text-gradient">Willkommen bei der SU Bayern.</span>
      </h2>
      <p className="mt-3 text-ink-300">
        Wir richten gerade deinen Mitgliederbereich ein …
      </p>
    </motion.div>
  );
}
