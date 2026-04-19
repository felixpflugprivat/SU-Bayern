"use client";

import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useStore, type BuiltForm } from "@/lib/store";

type FieldType = "text" | "email" | "textarea" | "select";

const FIELD_OPTIONS: { type: FieldType; label: string }[] = [
  { type: "text", label: "Text" },
  { type: "email", label: "E-Mail" },
  { type: "textarea", label: "Textfeld" },
  { type: "select", label: "Auswahl" },
];

export default function FormBuilder() {
  const { forms, addForm, removeForm } = useStore();
  const [title, setTitle] = useState("Neues Formular");
  const [fields, setFields] = useState<BuiltForm["fields"]>([
    { id: "f1", label: "Name", type: "text" },
  ]);

  function addField(type: FieldType) {
    setFields((f) => [
      ...f,
      {
        id: `f-${Date.now()}`,
        label: type === "email" ? "E-Mail" : "Neues Feld",
        type,
        options: type === "select" ? ["Option 1", "Option 2"] : undefined,
      },
    ]);
  }

  function update(id: string, patch: Partial<BuiltForm["fields"][number]>) {
    setFields((f) => f.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }

  function remove(id: string) {
    setFields((f) => f.filter((x) => x.id !== id));
  }

  function save() {
    if (!title.trim() || fields.length === 0) return;
    addForm({ id: `form-${Date.now()}`, title: title.trim(), fields });
    setTitle("Neues Formular");
    setFields([{ id: "f1", label: "Name", type: "text" }]);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">
          Formular-Builder
        </h2>
        <p className="text-ink-400 text-sm">
          Baue Apple-Style Formulare für Anmeldungen, Umfragen oder Anträge.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Builder */}
        <div className="bento p-5 space-y-4">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-apple text-base font-medium"
            placeholder="Formular-Titel"
          />
          <div className="space-y-2">
            {fields.map((f) => (
              <div
                key={f.id}
                className="flex items-center gap-2 p-3 rounded-2xl bg-white/[0.04] border border-white/[0.06]"
              >
                <input
                  value={f.label}
                  onChange={(e) => update(f.id, { label: e.target.value })}
                  className="flex-1 bg-transparent outline-none text-sm text-white"
                />
                <select
                  value={f.type}
                  onChange={(e) =>
                    update(f.id, { type: e.target.value as FieldType })
                  }
                  className="bg-white/[0.06] border border-white/[0.06] text-xs text-ink-200 rounded-lg px-2 py-1.5 outline-none"
                >
                  {FIELD_OPTIONS.map((o) => (
                    <option key={o.type} value={o.type}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => remove(f.id)}
                  className="p-1.5 rounded-lg text-accent-rose hover:bg-accent-rose/20"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {FIELD_OPTIONS.map((o) => (
              <button
                key={o.type}
                onClick={() => addField(o.type)}
                className="text-xs inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08]"
              >
                <Plus className="w-3 h-3" /> {o.label}
              </button>
            ))}
          </div>

          <button onClick={save} className="btn-bavaria w-full text-sm mt-3">
            Formular speichern
          </button>
        </div>

        {/* Live preview */}
        <div className="bento p-5">
          <p className="text-xs uppercase tracking-wider text-ink-400 mb-4">
            Live-Vorschau
          </p>
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          <form className="mt-4 space-y-3">
            {fields.map((f) => (
              <div key={f.id}>
                <label className="block text-xs text-ink-400 mb-1.5">
                  {f.label}
                </label>
                {f.type === "textarea" ? (
                  <textarea rows={3} className="input-apple resize-none" />
                ) : f.type === "select" ? (
                  <select className="input-apple">
                    {(f.options ?? []).map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input type={f.type} className="input-apple" />
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn-primary text-sm w-full mt-2"
              disabled
            >
              Absenden (Vorschau)
            </button>
          </form>
        </div>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-ink-400 mb-3">
          Gespeicherte Formulare
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {forms.map((f) => (
            <div
              key={f.id}
              className="bento p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-medium">{f.title}</p>
                <p className="text-xs text-ink-400">{f.fields.length} Felder</p>
              </div>
              <button
                onClick={() => removeForm(f.id)}
                className="text-accent-rose text-xs hover:underline"
              >
                Löschen
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
