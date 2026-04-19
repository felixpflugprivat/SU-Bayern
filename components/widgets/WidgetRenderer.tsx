"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Download,
  ExternalLink,
  FileText,
  Folder,
  Image as ImageIcon,
  Link as LinkIcon,
  Newspaper,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useStore, type WidgetInstance } from "@/lib/store";
import { useAuth } from "@/lib/auth";

const SIZE_CLASS: Record<WidgetInstance["size"], string> = {
  sm: "col-span-12 md:col-span-3",
  md: "col-span-12 md:col-span-4",
  lg: "col-span-12 md:col-span-6",
  xl: "col-span-12",
};

export function widgetSizeClass(size: WidgetInstance["size"]) {
  return SIZE_CLASS[size];
}

/**
 * Renders just the card body (no col-span wrapper). Use inside grid items.
 */
export function WidgetCard({
  widget,
  editable = false,
  onRemove,
  onResize,
}: {
  widget: WidgetInstance;
  editable?: boolean;
  onRemove?: () => void;
  onResize?: (size: WidgetInstance["size"]) => void;
}) {
  return (
    <div className="bento p-6 h-full relative group">
      {editable && (
        <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          {(["sm", "md", "lg", "xl"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onResize?.(s)}
              className={`text-[10px] uppercase px-1.5 py-0.5 rounded ${
                widget.size === s
                  ? "bg-white text-black"
                  : "bg-white/10 text-ink-200 hover:bg-white/20"
              }`}
            >
              {s}
            </button>
          ))}
          <button
            onClick={onRemove}
            className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-accent-rose/20 text-accent-rose hover:bg-accent-rose/30"
          >
            Entfernen
          </button>
        </div>
      )}
      <WidgetBody widget={widget} />
    </div>
  );
}

/**
 * Default export: includes the col-span wrapper for use directly in a grid.
 */
export default function WidgetRenderer({ widget }: { widget: WidgetInstance }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={SIZE_CLASS[widget.size]}
    >
      <WidgetCard widget={widget} />
    </motion.div>
  );
}

function WidgetBody({ widget }: { widget: WidgetInstance }) {
  switch (widget.type) {
    case "welcome":
      return <WelcomeWidget />;
    case "files":
      return <FilesWidget />;
    case "news":
      return <NewsWidget />;
    case "events":
      return <EventsWidget />;
    case "stats":
      return <StatsWidget />;
    case "links":
      return <LinksWidget />;
    case "calendar":
      return <CalendarWidget />;
    case "media":
      return <MediaWidget />;
    default:
      return <p className="text-ink-400">Unbekanntes Widget</p>;
  }
}

function WelcomeWidget() {
  const { user } = useAuth();
  const first = user?.name?.split(" ")[0] ?? "Mitglied";
  return (
    <div className="flex items-center gap-5">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-bavaria-blue to-accent-violet flex items-center justify-center shadow-[0_0_32px_-8px_rgba(124,58,237,0.6)]">
        <Sparkles className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-xs text-ink-400 uppercase tracking-wider">Willkommen</p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Hallo, {first} <span className="text-ink-400">·</span>{" "}
          <span className="text-gradient-blue">{user?.bezirk ?? "SU Bayern"}</span>
        </h2>
      </div>
    </div>
  );
}

function FilesWidget() {
  const { files } = useStore();
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <Folder className="w-4 h-4 text-accent-amber" />
        <p className="text-xs uppercase tracking-wider text-ink-300">
          Mitglieder-Dateien
        </p>
      </div>
      <ul className="divide-y divide-white/[0.06]">
        {files.map((f) => (
          <li
            key={f.id}
            className="flex items-center justify-between gap-3 py-3 group/file"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/[0.06] flex items-center justify-center shrink-0">
                <FileIcon name={f.name} />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-white truncate">{f.name}</p>
                <p className="text-xs text-ink-400">
                  {f.category} · {f.size}
                </p>
              </div>
            </div>
            <a
              href={f.url}
              download
              className="opacity-0 group-hover/file:opacity-100 transition-opacity inline-flex items-center gap-1 text-xs text-white/80 hover:text-white"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FileIcon({ name }: { name: string }) {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "zip" || ext === "png" || ext === "jpg") {
    return <ImageIcon className="w-4 h-4 text-accent-cyan" />;
  }
  return <FileText className="w-4 h-4 text-bavaria-sky" />;
}

function NewsWidget() {
  const { news } = useStore();
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <Newspaper className="w-4 h-4 text-accent-rose" />
        <p className="text-xs uppercase tracking-wider text-ink-300">News</p>
      </div>
      <ul className="space-y-4">
        {news.slice(0, 4).map((n) => (
          <li key={n.id} className="border-l-2 border-white/[0.08] pl-4">
            <p className="text-sm font-medium leading-snug">{n.title}</p>
            <p className="text-xs text-ink-400 mt-1">{n.excerpt}</p>
            <p className="text-[10px] text-ink-500 mt-1.5 uppercase tracking-wider">
              {new Date(n.date).toLocaleDateString("de-DE", {
                day: "2-digit",
                month: "short",
              })}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EventsWidget() {
  const { events } = useStore();
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <CalendarDays className="w-4 h-4 text-accent-violet" />
        <p className="text-xs uppercase tracking-wider text-ink-300">Termine</p>
      </div>
      <ul className="space-y-3">
        {events.map((e) => {
          const d = new Date(e.date);
          return (
            <li
              key={e.id}
              className="flex items-center gap-4 p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
            >
              <div className="text-center w-12 shrink-0">
                <p className="text-[10px] uppercase text-ink-400">
                  {d.toLocaleDateString("de-DE", { month: "short" })}
                </p>
                <p className="text-xl font-semibold tracking-tight">
                  {d.getDate()}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{e.title}</p>
                <p className="text-xs text-ink-400 truncate">{e.location}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function StatsWidget() {
  const stats = [
    { label: "Mitglieder", value: "12.4k", trend: "+8%" },
    { label: "Bezirke", value: "7" },
    { label: "Events / Jahr", value: "120+" },
    { label: "Posts 2026", value: "248", trend: "+22%" },
  ];
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp className="w-4 h-4 text-accent-cyan" />
        <p className="text-xs uppercase tracking-wider text-ink-300">
          Organisation
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-4"
          >
            <p className="text-xs text-ink-400">{s.label}</p>
            <p className="text-2xl font-semibold tracking-tight mt-1">
              {s.value}
            </p>
            {s.trend && (
              <p className="text-xs text-accent-cyan mt-0.5">{s.trend}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function LinksWidget() {
  const links = [
    { label: "Satzung & Geschäftsordnung", href: "#" },
    { label: "Pressespiegel", href: "#" },
    { label: "Bezirksgeschäftsstellen", href: "#" },
    { label: "Mitgliederportal Hilfe", href: "#" },
  ];
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <LinkIcon className="w-4 h-4 text-bavaria-sky" />
        <p className="text-xs uppercase tracking-wider text-ink-300">
          Schnellzugriff
        </p>
      </div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] transition-colors text-sm"
            >
              {l.label}
              <ExternalLink className="w-3.5 h-3.5 text-ink-400" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CalendarWidget() {
  const today = new Date();
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <CalendarDays className="w-4 h-4 text-accent-amber" />
        <p className="text-xs uppercase tracking-wider text-ink-300">
          {today.toLocaleDateString("de-DE", { month: "long", year: "numeric" })}
        </p>
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d) => (
          <div
            key={d}
            className={`aspect-square rounded-lg flex items-center justify-center text-xs ${
              d === today.getDate()
                ? "bg-accent-violet text-white"
                : "bg-white/[0.04] text-ink-300 hover:bg-white/[0.08]"
            }`}
          >
            {d}
          </div>
        ))}
      </div>
    </div>
  );
}

function MediaWidget() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-5">
        <ImageIcon className="w-4 h-4 text-accent-rose" />
        <p className="text-xs uppercase tracking-wider text-ink-300">Galerie</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          "from-bavaria-blue to-accent-violet",
          "from-accent-amber to-accent-rose",
          "from-accent-cyan to-bavaria-blue",
          "from-accent-violet to-accent-rose",
          "from-emerald-500 to-accent-cyan",
          "from-bavaria-sky to-accent-violet",
        ].map((g, i) => (
          <div
            key={i}
            className={`aspect-square rounded-xl bg-gradient-to-br ${g}`}
          />
        ))}
      </div>
    </div>
  );
}
