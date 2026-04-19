"use client";

import { File as FileIcon, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import { useStore, type FileItem } from "@/lib/store";

const CATEGORIES = ["Leitfäden", "Anträge", "Bilder & Logos", "Presse", "Sonstiges"];

export default function FileManager() {
  const { files, addFile, removeFile } = useStore();
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);

  function add() {
    if (!name.trim()) return;
    const f: FileItem = {
      id: `f-${Date.now()}`,
      name: name.trim(),
      category,
      size: `${Math.floor(Math.random() * 9000 + 200)} KB`,
      url: "#",
      uploadedAt: new Date().toISOString().slice(0, 10),
    };
    addFile(f);
    setName("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Datei-Manager</h2>
        <p className="text-ink-400 text-sm">
          Lade Leitfäden, Anträge oder Logos hoch — Mitglieder sehen sie sofort.
        </p>
      </div>

      <div className="bento p-5">
        <p className="text-xs uppercase tracking-wider text-ink-400 mb-3">
          Neue Datei (Demo)
        </p>
        <div className="flex flex-col md:flex-row gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Dateiname.pdf"
            className="input-apple md:flex-1"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-apple md:w-48"
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button onClick={add} className="btn-primary text-sm">
            <Upload className="w-4 h-4" />
            Hinzufügen
          </button>
        </div>
      </div>

      <div className="bento p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-xs uppercase tracking-wider text-ink-400">
            <tr className="border-b border-white/[0.06]">
              <th className="text-left px-5 py-3 font-medium">Datei</th>
              <th className="text-left px-5 py-3 font-medium">Kategorie</th>
              <th className="text-left px-5 py-3 font-medium hidden md:table-cell">
                Größe
              </th>
              <th className="text-left px-5 py-3 font-medium hidden md:table-cell">
                Hochgeladen
              </th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {files.map((f) => (
              <tr
                key={f.id}
                className="border-b border-white/[0.04] last:border-b-0 hover:bg-white/[0.02]"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.06] flex items-center justify-center">
                      <FileIcon className="w-4 h-4 text-bavaria-sky" />
                    </div>
                    <span className="truncate">{f.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-ink-300">{f.category}</td>
                <td className="px-5 py-3 text-ink-400 hidden md:table-cell">
                  {f.size}
                </td>
                <td className="px-5 py-3 text-ink-400 hidden md:table-cell">
                  {f.uploadedAt}
                </td>
                <td className="px-5 py-3 text-right">
                  <button
                    onClick={() => removeFile(f.id)}
                    className="text-accent-rose hover:bg-accent-rose/20 p-1.5 rounded-lg"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
