"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface TextStyle {
  color?: string;
  fontSize?: string;
  fontWeight?: string;
}

export interface ContentEntry {
  text: string;
  style?: TextStyle;
}

export type ContentKey = string;

interface EditModeState {
  editMode: boolean;
  setEditMode: (v: boolean) => void;
  content: Record<ContentKey, ContentEntry>;
  get: (key: ContentKey, fallback: ContentEntry) => ContentEntry;
  set: (key: ContentKey, value: ContentEntry) => void;
  reset: (key: ContentKey) => void;
  resetAll: () => void;
}

const ContentContext = createContext<EditModeState | null>(null);
const STORAGE_KEY = "su-bayern.content.v1";

const DEFAULTS: Record<ContentKey, ContentEntry> = {
  // Hero
  "hero.badge": { text: "Landeskongress 2026 · Anmeldung läuft" },
  "hero.line1": { text: "Junge Politik.", style: { color: "" } },
  "hero.line2": { text: "Bayerische Stärke.", style: { color: "" } },
  "hero.sub": {
    text: "Wir sind die Schüler Union Bayern – die größte überparteiliche Schülerorganisation des Freistaats. Gestalte mit, was morgen entschieden wird.",
    style: { color: "#a1a1aa" },
  },
  "hero.cta1": { text: "Mitglied werden" },
  "hero.cta2": { text: "Mehr erfahren" },

  // Mission Section
  "mission.label": { text: "Unsere Mission", style: { color: "#06b6d4" } },
  "mission.h2a": { text: "Eine Generation,", style: { color: "" } },
  "mission.h2b": { text: "die nicht zuschaut.", style: { color: "" } },
  "mission.sub": {
    text: "Sieben Bezirksverbände. Tausende Mitglieder. Eine Idee: Bayern stark machen – aus der Perspektive derer, die seine Zukunft erleben werden.",
    style: { color: "#a1a1aa" },
  },

  // Bento Cards
  "bento.bildung.h3": { text: "Schule, die Zukunft kann." },
  "bento.bildung.p": {
    text: "Unser 12-Punkte-Plan für die Bildungspolitik: Digitalisierung mit Substanz, ehrliches Bewerten, mehr Praxis, weniger Bürokratie.",
    style: { color: "#a1a1aa" },
  },
  "bento.members.value": { text: "12.400" },
  "bento.members.label": { text: "aktive Mitglieder in Bayern", style: { color: "#a1a1aa" } },
  "bento.voice.h3": { text: "Stimme, die gehört wird." },
  "bento.voice.p": {
    text: "Direkter Draht in die CSU-Fraktion, regelmäßige Treffen mit Ministern und Abgeordneten – wir bringen euch dorthin, wo Politik gemacht wird.",
    style: { color: "#a1a1aa" },
  },
  "bento.digital.h3": { text: "Digital first." },
  "bento.digital.p": {
    text: "Eigene Plattform, eigene Tools, eigene Daten. Wir leben, was wir fordern.",
    style: { color: "#a1a1aa" },
  },
  "bento.quote": {
    text: '\u201EWir wollen Schule, die nicht verwaltet, sondern befähigt.\u201C',
  },
  "bento.quote.author": {
    text: "— Landesvorsitzender, Pressekonferenz April 2026",
    style: { color: "#52525b" },
  },
  "bento.bezirke.h3": { text: "Sieben Bezirke. Eine Bewegung." },

  // Themen
  "themen.label": { text: "Themen", style: { color: "#f59e0b" } },
  "themen.h2": { text: "Wofür wir stehen." },

  // CTA
  "cta.h2": { text: "Bereit, etwas zu bewegen?" },
  "cta.sub": {
    text: "In unter zwei Minuten Mitglied werden – im neuen, schlanken Anmelde-Flow.",
    style: { color: "#a1a1aa" },
  },
  "cta.btn1": { text: "Mitgliedschaft konfigurieren" },
  "cta.btn2": { text: "Mehr lesen" },

  // Footer
  "footer.text": { text: "© 2026 Schüler Union Bayern · Landesgeschäftsstelle München", style: { color: "#52525b" } },

  // Join page
  "join.h1": { text: "Konfiguriere deine Mitgliedschaft." },
  "join.sub": {
    text: "Wie ein iPhone-Kauf: vier Schritte, glasklare Optionen, in unter zwei Minuten fertig.",
    style: { color: "#a1a1aa" },
  },

  // Members page
  "members.h1": { text: "Dein persönlicher Hub." },
  "members.sub": {
    text: "Vorkonfiguriert von der Landesgeschäftsstelle, optimiert für dich.",
    style: { color: "#a1a1aa" },
  },

  // Nav
  "nav.logo.text": { text: "Schüler Union Bayern" },
};

function readStorage(): Record<ContentKey, ContentEntry> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [overrides, setOverrides] = useState<Record<ContentKey, ContentEntry>>({});
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    setOverrides(readStorage());
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
      } catch {}
    }
  }, [overrides]);

  const get = useCallback(
    (key: ContentKey, fallback: ContentEntry): ContentEntry => {
      if (overrides[key]) return overrides[key];
      if (DEFAULTS[key]) return DEFAULTS[key];
      return fallback;
    },
    [overrides]
  );

  const set = useCallback((key: ContentKey, value: ContentEntry) => {
    setOverrides((prev) => ({ ...prev, [key]: value }));
  }, []);

  const reset = useCallback((key: ContentKey) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setOverrides({});
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const content: Record<ContentKey, ContentEntry> = useMemo(() => {
    const merged: Record<ContentKey, ContentEntry> = { ...DEFAULTS };
    Object.keys(overrides).forEach((k) => {
      merged[k] = overrides[k];
    });
    return merged;
  }, [overrides]);

  const value = useMemo<EditModeState>(
    () => ({ editMode, setEditMode, content, get, set, reset, resetAll }),
    [editMode, content, get, set, reset, resetAll]
  );

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used inside ContentProvider");
  return ctx;
}

export function useText(key: ContentKey, fallback = "") {
  const { get, editMode, set } = useContent();
  const entry = get(key, { text: fallback });
  return { entry, editMode, set };
}
