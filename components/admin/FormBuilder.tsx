"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useStore, type BuiltForm, type FormFieldType as FieldType } from "@/lib/store";

const FIELD_LABELS: Record<FieldType, string> = {
  text: "Textfeld",
  email: "E-Mail",
  tel: "Telefon",
  number: "Zahl",
  textarea: "Langes Textfeld",
  select: "Auswahl (Dropdown)",
  checkbox: "Checkbox",
  date: "Datum",
};

const FIELD_COLORS: Record<FieldType, string> = {
  text: "bg-bavaria-blue/20 text-bavaria-sky",
  email: "bg-accent-violet/20 text-accent-violet",
  tel: "bg-accent-cyan/20 text-accent-cyan",
  number: "bg-accent-amber/20 text-accent-amber",
  textarea: "bg-accent-rose/20 text-accent-rose",
  select: "bg-emerald-500/20 text-emerald-400",
  checkbox: "bg-ink-300/20 text-ink-200",
  date: "bg-accent-violet/20 text-accent-violet",
};

export default function FormBuilder() {
  const { forms, addForm, removeForm } = useStore();
  const [title, setTitle] = useState("Neues Formular");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<BuiltForm["fields"]>([
    { id: "f1", label: "Vollständiger Name", type: "text" },
    { id: "f2", label: "E-Mail-Adresse", type: "email" },
  ]);
  const [expandedField, setExpandedField] = useState<string | null>(null);

  function addField(type: FieldType) {
    const f = {
      id: `f-${Date.now()}`,
      label: FIELD_LABELS[type],
      type,
      options: type === "select" ? ["Option 1", "Option 2", "Option 3"] : undefined,
    };
    setFields((prev) => [...prev, f]);
    setExpandedField(f.id);
  }

  function updateField(id: string, patch: Partial<BuiltForm["fields"][number]>) {
    setFields((f) => f.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }

  function removeField(id: string) {
    setFields((f) => f.filter((x) => x.id !== id));
    if (expandedField === id) setExpandedField(null);
  }

  function moveField(id: string, dir: -1 | 1) {
    setFields((f) => {
      const idx = f.findIndex((x) => x.id === id);
      if (idx === -1) return f;
      const next = [...f];
      const [item] = next.splice(idx, 1);
      next.splice(idx + dir, 0, item);
      return next;
    });
  }

  function updateOption(fieldId: string, idx: number, value: string) {
    setFields((f) =>
      f.map((x) => {
        if (x.id !== fieldId || !x.options) return x;
        const opts = [...x.options];
        opts[idx] = value;
        return { ...x, options: opts };
      })
    );
  }

  function addOption(fieldId: string) {
    setFields((f) =>
      f.map((x) =>
        x.id === fieldId
          ? { ...x, options: [...(x.options ?? []), `Option ${(x.options?.length ?? 0) + 1}`] }
          : x
      )
    );
  }

  function removeOption(fieldId: string, idx: number) {
    setFields((f) =>
      f.map((x) =>
        x.id === fieldId
          ? { ...x, options: x.options?.filter((_, i) => i !== idx) }
          : x
      )
    );
  }

  function save() {
    if (!title.trim() || fields.length === 0) return;
    addForm({ id: `form-${Date.now()}`, title: title.trim(), fields });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Formular-Builder</h2>
        <p className="text-ink-400 text-sm">
          Baue beliebige Formulare — vollständig editierbar, live vorschaubar.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-5 items-start">
        {/* ── Builder ── */}
        <div className="space-y-4">
          {/* Form meta */}
          <div className="bento p-5 space-y-3">
            <div>
              <label className="block text-xs text-ink-400 mb-1.5">Formular-Titel</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-apple text-lg font-semibold"
                placeholder="z.B. Anmeldung Sommerakademie"
              />
            </div>
            <div>
              <label className="block text-xs text-ink-400 mb-1.5">Beschreibung (optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="input-apple resize-none"
                placeholder="Kurze Info für das Formular …"
              />
            </div>
          </div>

          {/* Fields */}
          <div className="space-y-2">
            <AnimatePresence>
              {fields.map((field, idx) => (
                <motion.div
                  key={field.id}
                  layout
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="bento p-0 overflow-hidden"
                >
                  {/* Field header */}
                  <div
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-white/[0.02]"
                    onClick={() =>
                      setExpandedField(expandedField === field.id ? null : field.id)
                    }
                  >
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${FIELD_COLORS[field.type as FieldType] ?? "bg-white/10 text-ink-200"}`}>
                      {FIELD_LABELS[field.type as FieldType] ?? field.type}
                    </span>
                    <span className="flex-1 text-sm font-medium truncate">
                      {field.label}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => { e.stopPropagation(); moveField(field.id, -1); }}
                        disabled={idx === 0}
                        className="p-1 rounded-lg text-ink-400 hover:text-white disabled:opacity-20"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); moveField(field.id, 1); }}
                        disabled={idx === fields.length - 1}
                        className="p-1 rounded-lg text-ink-400 hover:text-white disabled:opacity-20"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeField(field.id); }}
                        className="p-1 rounded-lg text-accent-rose hover:bg-accent-rose/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-ink-400 transition-transform ${expandedField === field.id ? "rotate-180" : ""}`}
                      />
                    </div>
                  </div>

                  {/* Field settings */}
                  <AnimatePresence>
                    {expandedField === field.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t border-white/[0.06]"
                      >
                        <div className="p-4 space-y-3">
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs text-ink-400 mb-1.5">Feldbezeichnung</label>
                              <input
                                value={field.label}
                                onChange={(e) => updateField(field.id, { label: e.target.value })}
                                className="input-apple"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-ink-400 mb-1.5">Feldtyp</label>
                              <select
                                value={field.type}
                                onChange={(e) => updateField(field.id, { type: e.target.value as FieldType })}
                                className="input-apple"
                              >
                                {Object.entries(FIELD_LABELS).map(([k, v]) => (
                                  <option key={k} value={k}>{v}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Options for select */}
                          {field.type === "select" && (
                            <div>
                              <label className="block text-xs text-ink-400 mb-2">Optionen</label>
                              <div className="space-y-1.5">
                                {(field.options ?? []).map((opt, oi) => (
                                  <div key={oi} className="flex items-center gap-2">
                                    <input
                                      value={opt}
                                      onChange={(e) => updateOption(field.id, oi, e.target.value)}
                                      className="flex-1 input-apple py-2 text-sm"
                                    />
                                    <button
                                      onClick={() => removeOption(field.id, oi)}
                                      className="p-1.5 rounded-lg text-accent-rose hover:bg-accent-rose/20"
                                    >
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                                <button
                                  onClick={() => addOption(field.id)}
                                  className="text-xs inline-flex items-center gap-1 text-ink-400 hover:text-white"
                                >
                                  <Plus className="w-3 h-3" /> Option hinzufügen
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Add field buttons */}
          <div className="bento p-4">
            <p className="text-xs text-ink-400 uppercase tracking-wider mb-3">Feld hinzufügen</p>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(FIELD_LABELS) as FieldType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => addField(type)}
                  className={`text-xs inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full ${FIELD_COLORS[type]} border border-current/20 hover:opacity-80 transition-opacity`}
                >
                  <Plus className="w-3 h-3" />
                  {FIELD_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          <button onClick={save} className="btn-bavaria w-full text-sm">
            Formular speichern
          </button>
        </div>

        {/* ── Live Preview ── */}
        <div className="bento p-6 lg:sticky lg:top-24">
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-4">
            Live-Vorschau
          </p>
          <h3 className="text-xl font-semibold tracking-tight mb-1">{title || "Formular"}</h3>
          {description && <p className="text-sm text-ink-400 mb-4">{description}</p>}
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            {fields.map((f) => (
              <div key={f.id}>
                <label className="block text-xs text-ink-400 mb-1.5">{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea rows={3} className="input-apple resize-none" />
                ) : f.type === "select" ? (
                  <select className="input-apple">
                    {(f.options ?? []).map((o) => <option key={o}>{o}</option>)}
                  </select>
                ) : f.type === "checkbox" ? (
                  <label className="flex items-center gap-2 text-sm text-ink-200">
                    <input type="checkbox" className="w-4 h-4 accent-accent-cyan" />
                    {f.label}
                  </label>
                ) : (
                  <input type={f.type} className="input-apple" />
                )}
              </div>
            ))}
            <button type="button" className="btn-primary text-sm w-full mt-2" disabled>
              Absenden (Vorschau)
            </button>
          </form>
        </div>
      </div>

      {/* Saved forms */}
      {forms.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-3">
            Gespeicherte Formulare
          </p>
          <div className="grid md:grid-cols-2 gap-3">
            {forms.map((f) => (
              <div key={f.id} className="bento p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{f.title}</p>
                  <p className="text-xs text-ink-400">{f.fields.length} Felder</p>
                </div>
                <button
                  onClick={() => removeForm(f.id)}
                  className="p-1.5 rounded-lg text-accent-rose hover:bg-accent-rose/20"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
