"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Eye, Pencil, RotateCcw, Check } from "lucide-react";
import { useState } from "react";
import { useContent } from "@/lib/content";
import { useAuth } from "@/lib/auth";

export default function EditModeBar() {
  const { user } = useAuth();
  const { editMode, setEditMode, resetAll } = useContent();
  const [saved, setSaved] = useState(false);

  if (!user || user.role !== "admin") return null;

  function handleSave() {
    setEditMode(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <AnimatePresence>
      {true && (
        <motion.div
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          exit={{ y: 80 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[300] flex items-center gap-2 glass-strong rounded-2xl px-4 py-2.5 shadow-2xl"
        >
          <span className="text-xs text-ink-300 mr-1">
            {editMode ? "✏ Edit-Modus aktiv — Texte direkt anklicken" : "Admin-Werkzeuge"}
          </span>

          <button
            onClick={() => setEditMode(!editMode)}
            className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl transition-all ${
              editMode
                ? "bg-accent-cyan text-black font-medium"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {editMode ? <Eye className="w-3.5 h-3.5" /> : <Pencil className="w-3.5 h-3.5" />}
            {editMode ? "Vorschau" : "Bearbeiten"}
          </button>

          {editMode && (
            <>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-white text-black font-medium hover:bg-ink-100 transition-all"
              >
                {saved ? <Check className="w-3.5 h-3.5" /> : null}
                {saved ? "Gespeichert!" : "Speichern"}
              </button>
              <button
                onClick={() => {
                  if (confirm("Alle Textänderungen zurücksetzen?")) resetAll();
                }}
                className="p-1.5 rounded-xl text-ink-400 hover:text-accent-rose hover:bg-accent-rose/10 transition-all"
                title="Alle Änderungen zurücksetzen"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
