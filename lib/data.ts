export const BEZIRKE = [
  { id: "obb", name: "Oberbayern", color: "#0057B8", capital: "München" },
  { id: "ndb", name: "Niederbayern", color: "#7c3aed", capital: "Landshut" },
  { id: "opf", name: "Oberpfalz", color: "#06b6d4", capital: "Regensburg" },
  { id: "ofr", name: "Oberfranken", color: "#f59e0b", capital: "Bayreuth" },
  { id: "mfr", name: "Mittelfranken", color: "#f43f5e", capital: "Nürnberg" },
  { id: "ufr", name: "Unterfranken", color: "#10b981", capital: "Würzburg" },
  { id: "swb", name: "Schwaben", color: "#5BC0EB", capital: "Augsburg" },
] as const;

export type BezirkId = (typeof BEZIRKE)[number]["id"];

export const INTERESTS = [
  { id: "bildung", label: "Bildung", icon: "GraduationCap", desc: "Schule, Lehrpläne, Digitalisierung" },
  { id: "wirtschaft", label: "Wirtschaft", icon: "TrendingUp", desc: "Märkte, Innovation, Mittelstand" },
  { id: "soziales", label: "Soziales", icon: "Users", desc: "Gemeinschaft, Familie, Solidarität" },
  { id: "umwelt", label: "Umwelt", icon: "Leaf", desc: "Klimaschutz mit Vernunft" },
  { id: "digital", label: "Digital", icon: "Cpu", desc: "Tech-Politik, KI, Souveränität" },
  { id: "europa", label: "Europa", icon: "Globe", desc: "Europäische Perspektiven" },
  { id: "sicherheit", label: "Sicherheit", icon: "Shield", desc: "Innere & äußere Sicherheit" },
  { id: "kultur", label: "Kultur", icon: "Palette", desc: "Bayerns Heimat & Identität" },
] as const;

export const TIERS = [
  {
    id: "aktiv",
    name: "Aktives Mitglied",
    tagline: "Gestalte mit. Bewege etwas.",
    price: "12 € / Jahr",
    perks: [
      "Stimmrecht auf allen Versammlungen",
      "Zugang zu allen Gremien",
      "Exklusive Trainings & Workshops",
      "Eigene SU-Bayern E-Mail",
    ],
    accent: "from-bavaria-blue via-accent-violet to-accent-cyan",
  },
  {
    id: "foerder",
    name: "Fördermitglied",
    tagline: "Unterstütze die nächste Generation.",
    price: "ab 24 € / Jahr",
    perks: [
      "Newsletter & Hintergrund-Briefings",
      "Einladung zu exklusiven Events",
      "Steuerlich absetzbare Spenden",
      "Patenschaft für Bezirksprojekte",
    ],
    accent: "from-accent-amber via-accent-rose to-accent-violet",
  },
] as const;

export type TierId = (typeof TIERS)[number]["id"];
