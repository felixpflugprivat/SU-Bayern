"use client";

import { useState } from "react";
import { useContent } from "@/lib/content";
import ColorPicker from "@/components/editable/ColorPicker";
import { Paintbrush, RotateCcw, Type } from "lucide-react";

const TEXT_KEYS = [
  { key: "hero.line1", label: "Hero – Zeile 1" },
  { key: "hero.line2", label: "Hero – Zeile 2" },
  { key: "hero.sub", label: "Hero – Untertitel" },
  { key: "hero.badge", label: "Hero – Badge" },
  { key: "hero.cta1", label: "Hero – Button 1" },
  { key: "hero.cta2", label: "Hero – Button 2" },
  { key: "mission.label", label: "Mission – Etikett" },
  { key: "mission.h2a", label: "Mission – Überschrift A" },
  { key: "mission.h2b", label: "Mission – Überschrift B" },
  { key: "mission.sub", label: "Mission – Untertext" },
  { key: "bento.bildung.h3", label: "Bento – Bildung Titel" },
  { key: "bento.bildung.p", label: "Bento – Bildung Text" },
  { key: "bento.members.value", label: "Bento – Mitglieder Zahl" },
  { key: "bento.members.label", label: "Bento – Mitglieder Label" },
  { key: "bento.voice.h3", label: "Bento – Stimme Titel" },
  { key: "bento.voice.p", label: "Bento – Stimme Text" },
  { key: "bento.digital.h3", label: "Bento – Digital Titel" },
  { key: "bento.digital.p", label: "Bento – Digital Text" },
  { key: "bento.quote", label: "Bento – Zitat" },
  { key: "bento.quote.author", label: "Bento – Zitat Autor" },
  { key: "bento.bezirke.h3", label: "Bento – Bezirke Titel" },
  { key: "themen.label", label: "Themen – Etikett" },
  { key: "themen.h2", label: "Themen – Überschrift" },
  { key: "cta.h2", label: "CTA – Überschrift" },
  { key: "cta.sub", label: "CTA – Untertext" },
  { key: "cta.btn1", label: "CTA – Button 1" },
  { key: "cta.btn2", label: "CTA – Button 2" },
  { key: "footer.text", label: "Footer Text" },
  { key: "members.h1", label: "Mitglieder – Titel" },
  { key: "members.sub", label: "Mitglieder – Untertext" },
  { key: "join.h1", label: "Anmeldung – Titel" },
  { key: "join.sub", label: "Anmeldung – Untertext" },
];

export default function StyleEditor() {
  const { get, set, reset, resetAll, content } = useContent();
  const [search, setSearch] = useState("");
  const [openColorKey, setOpenColorKey] = useState<string | null>(null);

  const filtered = TEXT_KEYS.filter(
    (k) =>
      !search ||
      k.label.toLowerCase().includes(search.toLowerCase()) ||
      k.key.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Text & Farben</h2>
          <p className="text-ink-400 text-sm">
            Bearbeite alle Texte und Farben der Website direkt hier — oder klicke
            im <strong className="text-white">Edit-Modus</strong> (Leiste unten)
            direkt auf der Seite.
          </p>
        </div>
        <button
          onClick={() => { if (confirm("Alle Texte zurücksetzen?")) resetAll(); }}
          className="inline-flex items-center gap-1.5 text-xs text-accent-rose hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Alles zurücksetzen
        </button>
      </div>

      <div className="relative">
        <Type className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Feld suchen …"
          className="input-apple pl-10"
        />
      </div>

      <div className="bento p-0 overflow-hidden divide-y divide-white/[0.06]">
        {filtered.map(({ key, label }) => {
          const entry = get(key, { text: "" });
          const isModified = Boolean(content[key] && JSON.stringify(content[key]) !== JSON.stringify({ text: "" }));
          return (
            <div key={key} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02]">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-ink-400 mb-1">{label}</p>
                <input
                  type="text"
                  value={entry.text}
                  onChange={(e) => set(key, { ...entry, text: e.target.value })}
                  className="w-full bg-transparent outline-none text-sm text-white placeholder:text-ink-500 border-b border-transparent focus:border-white/20 pb-0.5"
                />
              </div>

              {/* Color button */}
              <div className="relative shrink-0">
                <button
                  onClick={() => setOpenColorKey(openColorKey === key ? null : key)}
                  className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-xs border border-white/[0.06]"
                  title="Textfarbe ändern"
                >
                  <span
                    className="w-4 h-4 rounded-full border border-white/20"
                    style={{ background: entry.style?.color || "#ffffff" }}
                  />
                  <Paintbrush className="w-3 h-3 text-ink-300" />
                </button>
                {openColorKey === key && (
                  <div className="absolute right-0 top-9 z-50">
                    <ColorPicker
                      value={entry.style?.color || "#ffffff"}
                      onChange={(color) => set(key, { ...entry, style: { ...entry.style, color } })}
                      onClose={() => setOpenColorKey(null)}
                    />
                  </div>
                )}
              </div>

              {/* Reset single */}
              <button
                onClick={() => reset(key)}
                className="shrink-0 text-[10px] text-ink-500 hover:text-accent-rose px-2 py-1 rounded-lg hover:bg-accent-rose/10 transition-colors"
                title="Zurücksetzen"
              >
                Reset
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
