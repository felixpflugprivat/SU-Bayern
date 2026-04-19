"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type WidgetType =
  | "files"
  | "news"
  | "events"
  | "stats"
  | "welcome"
  | "links"
  | "calendar"
  | "media";

export interface WidgetInstance {
  id: string;
  type: WidgetType;
  title: string;
  size: "sm" | "md" | "lg" | "xl";
  config?: Record<string, unknown>;
}

export interface FileItem {
  id: string;
  name: string;
  category: string;
  size: string;
  url: string;
  uploadedAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
}

export interface SiteSection {
  id: string;
  title: string;
  body: string;
  visible: boolean;
}

export type FormFieldType = "text" | "email" | "tel" | "number" | "textarea" | "select" | "checkbox" | "date";

export interface BuiltForm {
  id: string;
  title: string;
  fields: { id: string; label: string; type: FormFieldType; options?: string[] }[];
}

interface StoreState {
  widgets: WidgetInstance[];
  files: FileItem[];
  news: NewsItem[];
  events: EventItem[];
  sections: SiteSection[];
  forms: BuiltForm[];
}

interface StoreContextValue extends StoreState {
  setWidgets: (next: WidgetInstance[]) => void;
  addWidget: (w: WidgetInstance) => void;
  removeWidget: (id: string) => void;
  updateWidget: (id: string, patch: Partial<WidgetInstance>) => void;
  reorderWidgets: (from: number, to: number) => void;
  addFile: (file: FileItem) => void;
  removeFile: (id: string) => void;
  addNews: (item: NewsItem) => void;
  addEvent: (item: EventItem) => void;
  addSection: (s: SiteSection) => void;
  toggleSection: (id: string) => void;
  removeSection: (id: string) => void;
  addForm: (f: BuiltForm) => void;
  removeForm: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const KEY = "su-bayern.store.v1";

const DEFAULT_STATE: StoreState = {
  widgets: [
    { id: "w-welcome", type: "welcome", title: "Willkommen", size: "xl" },
    { id: "w-files", type: "files", title: "Mitglieder-Dateien", size: "lg" },
    { id: "w-news", type: "news", title: "Aktuelle News", size: "md" },
    { id: "w-events", type: "events", title: "Nächste Termine", size: "md" },
    { id: "w-stats", type: "stats", title: "SU Bayern in Zahlen", size: "lg" },
  ],
  files: [
    {
      id: "f1",
      name: "Leitfaden_Bezirksarbeit_2026.pdf",
      category: "Leitfäden",
      size: "2,4 MB",
      url: "#",
      uploadedAt: "2026-04-02",
    },
    {
      id: "f2",
      name: "Antrag_Mitgliedsbeitrag_Erstattung.pdf",
      category: "Anträge",
      size: "180 KB",
      url: "#",
      uploadedAt: "2026-03-19",
    },
    {
      id: "f3",
      name: "Logo_SU_Bayern_RGB.zip",
      category: "Bilder & Logos",
      size: "5,1 MB",
      url: "#",
      uploadedAt: "2026-02-11",
    },
    {
      id: "f4",
      name: "Pressemappe_Frühjahr_2026.pdf",
      category: "Presse",
      size: "8,7 MB",
      url: "#",
      uploadedAt: "2026-04-10",
    },
  ],
  news: [
    {
      id: "n1",
      title: "Landeskongress 2026 in Nürnberg",
      excerpt: "Über 600 Delegierte werden zum großen Kongress erwartet.",
      date: "2026-04-15",
    },
    {
      id: "n2",
      title: "Neue Bildungsoffensive vorgestellt",
      excerpt: "Unser 12-Punkte-Plan für eine moderne Schule in Bayern.",
      date: "2026-04-08",
    },
    {
      id: "n3",
      title: "Stipendienprogramm gestartet",
      excerpt: "Wir fördern engagierte Mitglieder mit bis zu 1.500 €.",
      date: "2026-03-30",
    },
  ],
  events: [
    { id: "e1", title: "Bezirkstag Oberbayern", date: "2026-05-04", location: "München" },
    { id: "e2", title: "Sommerakademie", date: "2026-07-12", location: "Kloster Banz" },
    { id: "e3", title: "Berlin-Fahrt", date: "2026-06-21", location: "Bundestag" },
  ],
  sections: [
    { id: "s1", title: "Mission", body: "Die Stimme junger Politik in Bayern.", visible: true },
    { id: "s2", title: "Bezirksverbände", body: "Sieben starke Verbände in ganz Bayern.", visible: true },
    { id: "s3", title: "Mitgliedschaft", body: "Werde Teil der Bewegung.", visible: true },
  ],
  forms: [
    {
      id: "form1",
      title: "Anmeldung Sommerakademie",
      fields: [
        { id: "name", label: "Vollständiger Name", type: "text" },
        { id: "email", label: "E-Mail", type: "email" },
        { id: "bezirk", label: "Bezirksverband", type: "select", options: ["Oberbayern", "Niederbayern", "Schwaben"] },
        { id: "msg", label: "Anmerkung", type: "textarea" },
      ],
    },
  ],
};

function readState(): StoreState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoreState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, hydrated]);

  const update = useCallback(
    (fn: (prev: StoreState) => StoreState) => setState((p) => fn(p)),
    []
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      ...state,
      setWidgets: (widgets) => update((p) => ({ ...p, widgets })),
      addWidget: (w) => update((p) => ({ ...p, widgets: [...p.widgets, w] })),
      removeWidget: (id) =>
        update((p) => ({ ...p, widgets: p.widgets.filter((x) => x.id !== id) })),
      updateWidget: (id, patch) =>
        update((p) => ({
          ...p,
          widgets: p.widgets.map((x) => (x.id === id ? { ...x, ...patch } : x)),
        })),
      reorderWidgets: (from, to) =>
        update((p) => {
          const next = [...p.widgets];
          const [moved] = next.splice(from, 1);
          next.splice(to, 0, moved);
          return { ...p, widgets: next };
        }),
      addFile: (file) => update((p) => ({ ...p, files: [file, ...p.files] })),
      removeFile: (id) =>
        update((p) => ({ ...p, files: p.files.filter((f) => f.id !== id) })),
      addNews: (item) => update((p) => ({ ...p, news: [item, ...p.news] })),
      addEvent: (item) => update((p) => ({ ...p, events: [item, ...p.events] })),
      addSection: (s) => update((p) => ({ ...p, sections: [...p.sections, s] })),
      toggleSection: (id) =>
        update((p) => ({
          ...p,
          sections: p.sections.map((s) =>
            s.id === id ? { ...s, visible: !s.visible } : s
          ),
        })),
      removeSection: (id) =>
        update((p) => ({ ...p, sections: p.sections.filter((s) => s.id !== id) })),
      addForm: (f) => update((p) => ({ ...p, forms: [...p.forms, f] })),
      removeForm: (id) =>
        update((p) => ({ ...p, forms: p.forms.filter((x) => x.id !== id) })),
    }),
    [state, update]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
