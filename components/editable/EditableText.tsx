"use client";

import { useEffect, useRef, useState } from "react";
import { useContent, type ContentEntry, type ContentKey } from "@/lib/content";
import ColorPicker from "./ColorPicker";

interface Props {
  contentKey: ContentKey;
  fallback?: string;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
}

export default function EditableText({
  contentKey,
  fallback = "",
  as: Tag = "span",
  className = "",
  style,
}: Props) {
  const { editMode, get, set } = useContent();
  const entry = get(contentKey, { text: fallback });
  const [editing, setEditing] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Use a plain div ref for the contentEditable – we render the correct Tag for read-only
  const editRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const inlineStyle: React.CSSProperties = {
    ...style,
    color: entry.style?.color || undefined,
    fontSize: entry.style?.fontSize || undefined,
    fontWeight: entry.style?.fontWeight || undefined,
  };

  useEffect(() => {
    if (!editMode) {
      setEditing(false);
      setShowColorPicker(false);
    }
  }, [editMode]);

  useEffect(() => {
    function onDown(e: MouseEvent) {
      const outside =
        pickerRef.current && !pickerRef.current.contains(e.target as Node);
      const notEdit =
        editRef.current && !editRef.current.contains(e.target as Node);
      if (outside && notEdit) {
        setShowColorPicker(false);
        setEditing(false);
      }
    }
    if (editing || showColorPicker) {
      document.addEventListener("mousedown", onDown);
      return () => document.removeEventListener("mousedown", onDown);
    }
  }, [editing, showColorPicker]);

  function commit() {
    if (editRef.current) {
      set(contentKey, { ...entry, text: editRef.current.innerText });
    }
    if (!showColorPicker) setEditing(false);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setEditing(false);
      setShowColorPicker(false);
      editRef.current?.blur();
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      commit();
      editRef.current?.blur();
    }
  }

  // Read-only mode — render the correct semantic tag
  if (!editMode) {
    const ReadTag = Tag as React.ElementType;
    return (
      <ReadTag className={className} style={inlineStyle}>
        {entry.text}
      </ReadTag>
    );
  }

  // Edit mode — always render a div with contentEditable (no ref type issues)
  return (
    <span className="relative inline-block group/editable">
      <span
        className={`relative ${
          editing
            ? "ring-2 ring-accent-cyan ring-offset-1 ring-offset-black rounded-sm"
            : "ring-1 ring-dashed ring-white/20 rounded-sm hover:ring-accent-cyan/50 cursor-text"
        }`}
      >
        <div
          ref={editRef}
          contentEditable
          suppressContentEditableWarning
          onFocus={() => setEditing(true)}
          onBlur={commit}
          onKeyDown={onKeyDown}
          className={`${className} outline-none cursor-text`}
          style={inlineStyle}
        >
          {entry.text}
        </div>
      </span>

      {editing && (
        <span className="absolute -top-9 left-0 z-50 flex items-center gap-1 bg-ink-800 border border-white/10 rounded-lg px-2 py-1 shadow-xl text-xs whitespace-nowrap pointer-events-auto">
          <span className="text-ink-400">✏ Enter zum Speichern</span>
          <button
            onMouseDown={(e) => {
              e.preventDefault();
              setShowColorPicker((v) => !v);
            }}
            className="ml-2 flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20"
          >
            <span
              className="w-3 h-3 rounded-full border border-white/20"
              style={{ background: entry.style?.color || "#ffffff" }}
            />
            Farbe
          </button>
        </span>
      )}

      {showColorPicker && (
        <span
          ref={pickerRef as React.RefObject<HTMLSpanElement>}
          className="absolute top-8 left-0 z-[200]"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <ColorPicker
            value={entry.style?.color || "#ffffff"}
            onChange={(color) =>
              set(contentKey, { ...entry, style: { ...entry.style, color } })
            }
            onClose={() => setShowColorPicker(false)}
          />
        </span>
      )}
    </span>
  );
}
