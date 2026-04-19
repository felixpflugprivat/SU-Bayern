"use client";

import { Reorder } from "framer-motion";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useStore, type SiteSection } from "@/lib/store";

export default function SiteBuilder() {
  const { sections, addSection, removeSection, toggleSection } = useStore();
  const [list, setList] = useState<SiteSection[]>(sections);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  function handleAdd() {
    if (!title.trim()) return;
    const s: SiteSection = {
      id: `s-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      visible: true,
    };
    addSection(s);
    setList((l) => [...l, s]);
    setTitle("");
    setBody("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Website Builder</h2>
        <p className="text-ink-400 text-sm">
          Verwalte Sektionen und Tabs der öffentlichen Website per Drag & Drop.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-5">
        <div className="bento p-5">
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-3">
            Aktive Sektionen
          </p>
          <Reorder.Group
            axis="y"
            values={list}
            onReorder={setList}
            className="space-y-2"
          >
            {list.map((s) => (
              <Reorder.Item
                key={s.id}
                value={s}
                as="div"
                className="cursor-grab active:cursor-grabbing flex items-center gap-3 p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.06] transition-all"
              >
                <div className="w-1 h-8 rounded-full bg-gradient-to-b from-bavaria-blue to-accent-violet" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{s.title}</p>
                  <p className="text-xs text-ink-400 truncate">{s.body}</p>
                </div>
                <button
                  onClick={() => toggleSection(s.id)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-ink-300"
                  title={s.visible ? "Ausblenden" : "Einblenden"}
                >
                  {s.visible ? (
                    <Eye className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => {
                    removeSection(s.id);
                    setList((l) => l.filter((x) => x.id !== s.id));
                  }}
                  className="p-1.5 rounded-lg hover:bg-accent-rose/20 text-accent-rose"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>

        <div className="bento p-5 h-fit">
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-3">
            Neue Sektion
          </p>
          <div className="space-y-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Titel"
              className="input-apple"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Kurzbeschreibung"
              rows={3}
              className="input-apple resize-none"
            />
            <button onClick={handleAdd} className="btn-primary w-full text-sm">
              <Plus className="w-4 h-4" />
              Sektion hinzufügen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
