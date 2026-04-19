"use client";

import { motion } from "framer-motion";
import {
  Activity,
  CalendarDays,
  FileText,
  FormInput,
  Home,
  Image as ImageIcon,
  Layers,
  LogOut,
  Settings,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { useContent } from "@/lib/content";
import DashboardPanel from "@/components/admin/DashboardPanel";
import WidgetConfigurator from "@/components/admin/WidgetConfigurator";
import FormBuilder from "@/components/admin/FormBuilder";
import SiteBuilder from "@/components/admin/SiteBuilder";
import FileManager from "@/components/admin/FileManager";
import StyleEditor from "@/components/admin/StyleEditor";
import { Paintbrush, Pencil, Eye } from "lucide-react";

type TabId =
  | "dashboard"
  | "widgets"
  | "site"
  | "files"
  | "forms"
  | "members"
  | "styles";

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: Activity },
  { id: "styles", label: "Texte & Farben", icon: Paintbrush },
  { id: "widgets", label: "Mitglieder-Widgets", icon: Layers },
  { id: "site", label: "Website Builder", icon: Home },
  { id: "files", label: "Dateien", icon: FileText },
  { id: "forms", label: "Formulare", icon: FormInput },
  { id: "members", label: "Mitglieder", icon: Users },
];

export default function AdminPage() {
  const { user, loading, logout, setLoginModalOpen } = useAuth();
  const { editMode, setEditMode } = useContent();
  const router = useRouter();
  const [active, setActive] = useState<TabId>("dashboard");

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      setLoginModalOpen(true);
    }
  }, [user, loading, setLoginModalOpen]);

  if (loading) return null;

  if (!user || user.role !== "admin") {
    return (
      <div className="relative min-h-screen pt-32 px-6 flex items-center justify-center">
        <div className="aurora opacity-30" />
        <div className="relative z-10 max-w-md w-full text-center bento p-10">
          <div className="inline-flex w-12 h-12 rounded-2xl items-center justify-center bg-gradient-to-br from-accent-rose to-accent-amber mb-5">
            <ShieldAlert className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Master-Control gesperrt
          </h2>
          <p className="text-ink-400 text-sm mt-2">
            Nur die Landesgeschäftsstelle hat Zugriff auf diesen Bereich.
          </p>
          <button
            onClick={() => setLoginModalOpen(true)}
            className="btn-primary mt-6 text-sm"
          >
            Als Admin anmelden
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-20">
      <div className="aurora opacity-25" />
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 md:px-6 py-6">
        {/* Window-Frame im macOS-Stil */}
        <div className="rounded-3xl overflow-hidden border border-white/[0.08] bg-ink-900/60 backdrop-blur-3xl shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 h-11 border-b border-white/[0.06] bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <p className="text-xs text-ink-300 font-medium">
              SU Bayern · Master-Control
            </p>
            <div className="flex items-center gap-2 text-ink-400">
              <Settings className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Layout */}
          <div className="grid md:grid-cols-[240px_1fr] min-h-[78vh]">
            {/* Sidebar */}
            <aside className="border-r border-white/[0.06] bg-white/[0.015] p-3 hidden md:block">
              <div className="px-3 py-3 mb-2">
                <p className="text-xs text-ink-400">Eingeloggt als</p>
                <p className="text-sm font-medium truncate">{user.name}</p>
                <p className="text-[10px] text-ink-500 truncate">
                  {user.email}
                </p>
              </div>
              <nav className="space-y-0.5">
                {TABS.map((t) => {
                  const isActive = active === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setActive(t.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all ${
                        isActive
                          ? "bg-white/[0.08] text-white"
                          : "text-ink-300 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <t.icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{t.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div className="mt-6 pt-4 border-t border-white/[0.06] px-2 space-y-2">
                {/* Edit Mode Toggle */}
                <button
                  onClick={() => setEditMode(!editMode)}
                  className={`w-full flex items-center gap-2 text-xs px-2 py-1.5 rounded-xl transition-all ${
                    editMode
                      ? "bg-accent-cyan/20 text-accent-cyan"
                      : "text-ink-400 hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {editMode ? <Eye className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
                  {editMode ? "Edit-Modus deaktivieren" : "Seite direkt bearbeiten"}
                </button>
                <Link
                  href="/"
                  className="flex items-center gap-2 text-xs text-ink-400 hover:text-white"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Startseite ansehen
                </Link>
                <Link
                  href="/members"
                  className="flex items-center gap-2 text-xs text-ink-400 hover:text-white"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Vorschau Mitglieder­bereich
                </Link>
                <button
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  className="flex items-center gap-2 text-xs text-ink-400 hover:text-white"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Abmelden
                </button>
              </div>
            </aside>

            {/* Mobile tab bar */}
            <div className="md:hidden flex overflow-x-auto gap-1 px-3 py-3 border-b border-white/[0.06]">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs ${
                    active === t.id
                      ? "bg-white text-black"
                      : "bg-white/[0.06] text-ink-200"
                  }`}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <section className="p-5 md:p-8 overflow-hidden">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {active === "dashboard" && <DashboardPanel />}
                {active === "widgets" && <WidgetConfigurator />}
                {active === "site" && <SiteBuilder />}
                {active === "files" && <FileManager />}
                {active === "forms" && <FormBuilder />}
                {active === "styles" && <StyleEditor />}
                {active === "members" && <MembersPanel />}
              </motion.div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function MembersPanel() {
  const stats = [
    { label: "Aktive Mitglieder", value: 12483, icon: Users, color: "from-bavaria-blue to-accent-violet" },
    { label: "Neue diese Woche", value: 142, icon: TrendingUp, color: "from-accent-cyan to-bavaria-blue" },
    { label: "Events geplant", value: 18, icon: CalendarDays, color: "from-accent-amber to-accent-rose" },
    { label: "Bezirke aktiv", value: 7, icon: ImageIcon, color: "from-accent-violet to-accent-rose" },
  ];
  const recent = [
    { name: "Anna Bauer", bezirk: "Oberbayern", date: "vor 2 Std." },
    { name: "Max Huber", bezirk: "Mittelfranken", date: "vor 5 Std." },
    { name: "Lisa Maier", bezirk: "Schwaben", date: "gestern" },
    { name: "Tobias Reiter", bezirk: "Niederbayern", date: "vor 2 Tg." },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Mitgliederbericht</h2>
        <p className="text-ink-400 text-sm">Live-Daten aller Bezirke.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bento p-5">
            <div className={`inline-flex w-9 h-9 rounded-xl bg-gradient-to-br ${s.color} items-center justify-center mb-4`}>
              <s.icon className="w-4 h-4 text-white" />
            </div>
            <p className="text-2xl font-semibold tracking-tight">{s.value.toLocaleString("de-DE")}</p>
            <p className="text-xs text-ink-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="bento p-6">
        <p className="text-sm font-medium mb-4">Neueste Anmeldungen</p>
        <ul className="divide-y divide-white/[0.06]">
          {recent.map((r) => (
            <li key={r.name} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm">{r.name}</p>
                <p className="text-xs text-ink-400">{r.bezirk}</p>
              </div>
              <p className="text-xs text-ink-400">{r.date}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
