"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";

const PALETTE = [
  "#ffffff", "#f4f4f5", "#a1a1aa", "#71717a", "#52525b",
  "#000000", "#0057B8", "#5BC0EB", "#7c3aed", "#06b6d4",
  "#f59e0b", "#f43f5e", "#10b981", "#84cc16", "#ec4899",
  "#ff6b00", "#facc15", "#38bdf8", "#c084fc", "#fb923c",
];

interface Props {
  value: string;
  onChange: (color: string) => void;
  onClose: () => void;
}

export default function ColorPicker({ value, onChange, onClose }: Props) {
  const [hex, setHex] = useState(value);

  function applyHex(v: string) {
    const clean = v.startsWith("#") ? v : `#${v}`;
    if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(clean)) {
      onChange(clean);
    }
  }

  return (
    <div className="bg-ink-800 border border-white/[0.12] rounded-2xl p-4 shadow-2xl w-56">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-ink-300 font-medium">Textfarbe</span>
        <button onClick={onClose} className="text-ink-400 hover:text-white">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Palette */}
      <div className="grid grid-cols-5 gap-1.5 mb-3">
        {PALETTE.map((c) => (
          <button
            key={c}
            onClick={() => {
              setHex(c);
              onChange(c);
            }}
            className="relative w-8 h-8 rounded-lg border-2 transition-all hover:scale-110"
            style={{
              background: c,
              borderColor: value === c ? "white" : "transparent",
            }}
          >
            {value === c && (
              <Check
                className="w-3 h-3 absolute inset-0 m-auto"
                style={{ color: c === "#ffffff" ? "#000" : "#fff" }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Custom hex input */}
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-lg border border-white/20 shrink-0"
          style={{ background: hex }}
        />
        <input
          type="text"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          onBlur={() => applyHex(hex)}
          onKeyDown={(e) => e.key === "Enter" && applyHex(hex)}
          className="flex-1 bg-white/[0.06] border border-white/[0.08] rounded-lg px-2 py-1.5 text-xs text-white font-mono outline-none focus:border-white/30"
          placeholder="#000000"
          maxLength={7}
        />
        <input
          type="color"
          value={value.match(/^#[0-9a-fA-F]{6}$/) ? value : "#ffffff"}
          onChange={(e) => {
            setHex(e.target.value);
            onChange(e.target.value);
          }}
          className="w-8 h-8 rounded-lg cursor-pointer border-0 bg-transparent p-0"
          title="Farbe wählen"
        />
      </div>

      <button
        onClick={onClose}
        className="mt-3 w-full text-xs bg-white text-black rounded-lg py-1.5 font-medium hover:bg-ink-100"
      >
        Übernehmen
      </button>
    </div>
  );
}
