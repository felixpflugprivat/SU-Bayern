"use client";

import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import WidgetRenderer from "@/components/widgets/WidgetRenderer";
import EditableText from "@/components/editable/EditableText";

export default function MembersPage() {
  const { user, loading, setLoginModalOpen } = useAuth();
  const { widgets } = useStore();

  if (loading) return null;

  if (!user || user.role === "guest") {
    return <GateScreen onLogin={() => setLoginModalOpen(true)} />;
  }

  return (
    <div className="relative min-h-screen pt-24 pb-20 px-6">
      <div className="aurora opacity-40" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-10 flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-xs text-ink-400 uppercase tracking-widest mb-2">
              Mitgliederbereich
            </p>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              <EditableText contentKey="members.h1" fallback="Dein persönlicher Hub." className="text-gradient" />
            </h1>
            <p className="mt-2 text-sm max-w-lg">
              <EditableText contentKey="members.sub" fallback="Vorkonfiguriert von der Landesgeschäftsstelle, optimiert für dich." className="text-ink-400" />
            </p>
          </div>
          {user.role === "admin" && (
            <Link href="/admin" className="btn-ghost text-sm">
              Zum Admin-Bereich
            </Link>
          )}
        </header>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
          className="grid grid-cols-12 gap-4"
        >
          {widgets.map((w) => (
            <WidgetRenderer key={w.id} widget={w} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function GateScreen({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="relative min-h-screen pt-32 pb-20 px-6 flex items-center justify-center">
      <div className="aurora opacity-30" />
      <div className="relative z-10 max-w-md w-full text-center bento p-10">
        <div className="inline-flex w-12 h-12 rounded-2xl items-center justify-center bg-gradient-to-br from-bavaria-blue to-accent-violet mb-5">
          <Lock className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight">Mitgliederbereich</h2>
        <p className="text-ink-400 text-sm mt-2">
          Bitte melde dich an oder werde Mitglied, um den exklusiven Bereich zu sehen.
        </p>
        <div className="mt-7 flex flex-col gap-2">
          <button onClick={onLogin} className="btn-primary text-sm">Anmelden</button>
          <Link href="/join" className="btn-ghost text-sm">Jetzt Mitglied werden</Link>
        </div>
      </div>
    </div>
  );
}
