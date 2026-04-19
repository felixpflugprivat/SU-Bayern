"use client";

import { Reorder } from "framer-motion";
import {
  CalendarDays,
  FileText,
  Image as ImageIcon,
  Link as LinkIcon,
  Newspaper,
  Plus,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { useStore, type WidgetInstance, type WidgetType } from "@/lib/store";
import { WidgetCard, widgetSizeClass } from "@/components/widgets/WidgetRenderer";

const LIBRARY: {
  type: WidgetType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}[] = [
  { type: "welcome", label: "Welcome", icon: Sparkles, description: "Persönlicher Header" },
  { type: "files", label: "Dateien", icon: FileText, description: "Downloads für Mitglieder" },
  { type: "news", label: "News", icon: Newspaper, description: "Aktuelle Meldungen" },
  { type: "events", label: "Termine", icon: CalendarDays, description: "Kommende Veranstaltungen" },
  { type: "stats", label: "Statistiken", icon: TrendingUp, description: "Zahlen der Organisation" },
  { type: "links", label: "Quicklinks", icon: LinkIcon, description: "Schnellzugriff" },
  { type: "calendar", label: "Kalender", icon: CalendarDays, description: "Monatsübersicht" },
  { type: "media", label: "Galerie", icon: ImageIcon, description: "Bilder & Medien" },
];

export default function WidgetConfigurator() {
  const { widgets, addWidget, removeWidget, updateWidget, setWidgets } = useStore();

  function handleAdd(type: WidgetType, label: string) {
    const w: WidgetInstance = {
      id: `w-${Date.now()}`,
      type,
      title: label,
      size: "md",
    };
    addWidget(w);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Mitglieder-Widgets
          </h2>
          <p className="text-ink-400 text-sm">
            Wähle Widgets aus der Bibliothek. Verschiebe sie per Drag & Drop. So
            sehen Mitglieder ihren Bereich.
          </p>
        </div>
        <Link href="/members" className="btn-ghost text-xs" target="_blank">
          Live-Vorschau öffnen
        </Link>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-5">
        {/* Library */}
        <div className="bento p-5 h-fit lg:sticky lg:top-24">
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-4">
            Widget-Bibliothek
          </p>
          <div className="space-y-2">
            {LIBRARY.map((w) => (
              <button
                key={w.type}
                onClick={() => handleAdd(w.type, w.label)}
                className="w-full text-left flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.04] hover:border-white/[0.12] transition-all group"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-bavaria-blue/30 to-accent-violet/30 flex items-center justify-center shrink-0">
                  <w.icon className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{w.label}</p>
                  <p className="text-xs text-ink-400">{w.description}</p>
                </div>
                <Plus className="w-3.5 h-3.5 text-ink-400 opacity-0 group-hover:opacity-100 ml-auto self-center transition-opacity" />
              </button>
            ))}
          </div>
        </div>

        {/* Canvas */}
        <div>
          <div className="rounded-3xl border border-dashed border-white/[0.1] bg-white/[0.015] p-4 min-h-[400px]">
            {widgets.length === 0 ? (
              <div className="h-full min-h-[400px] flex items-center justify-center text-center text-ink-400 text-sm">
                Noch keine Widgets — füge welche aus der Bibliothek hinzu.
              </div>
            ) : (
              <Reorder.Group
                axis="y"
                values={widgets}
                onReorder={setWidgets}
                className="grid grid-cols-12 gap-3"
              >
                {widgets.map((w) => (
                  <Reorder.Item
                    key={w.id}
                    value={w}
                    as="div"
                    className={`${widgetSizeClass(w.size)} cursor-grab active:cursor-grabbing`}
                  >
                    <WidgetCard
                      widget={w}
                      editable
                      onRemove={() => removeWidget(w.id)}
                      onResize={(size) => updateWidget(w.id, { size })}
                    />
                  </Reorder.Item>
                ))}
              </Reorder.Group>
            )}
          </div>
          <p className="text-[11px] text-ink-500 mt-3 text-center">
            Tipp: Widgets per Drag verschieben, Größe oben rechts ändern.
          </p>
        </div>
      </div>
    </div>
  );
}

