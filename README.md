# Schüler Union Bayern · Web

Eine Apple-Niveau Website-Architektur für die **Schüler Union Bayern (SU Bayern)** —
mit Bento-Grids, Glassmorphism, „iPhone-Kauf"-Anmeldeflow und einem
macOS-ähnlichen Admin-Bereich, in dem die Landesgeschäftsstelle den
Mitgliederbereich per Drag & Drop selbst zusammenbaut.

> **Status:** Funktionaler Prototyp / Konzeptstudie. Persistenz läuft
> client-seitig über `localStorage` (kein Backend nötig — eine ehrliche
> Demo, die exakt zeigt, wie sich das Produkt anfühlen würde).

---

## 1 · UX-Konzept: „Admin-als-Architekt"

Die SU Bayern hat eine zentrale **Landesgeschäftsstelle** und sieben
Bezirksverbände. Damit jedes Mitglied das gleiche, professionell kuratierte
Erlebnis bekommt, gilt:

- Der **Admin (Landesgeschäftsstelle)** ist *Architekt*. Er wählt aus einer
  Bibliothek von Apple-Style Widgets (News, Termine, Dateien, Statistiken,
  Galerie, Quicklinks, Kalender, Welcome) und arrangiert sie per Drag & Drop
  zu einem perfekten Mitgliederbereich.
- Das **Mitglied** ist *Bewohner*. Es loggt sich ein und sieht **genau die
  Struktur, die der Admin gebaut hat**. Kein Konfigurations-Stress, keine
  „Welcher Block soll wohin?"-Müdigkeit. Stattdessen: ein klarer, ruhiger,
  hochwertiger Hub mit Fokus auf das Wichtigste — Datei-Downloads, News,
  nächste Termine.
- Die **öffentliche Website** ist ebenfalls modular: der Admin kann
  Sektionen (Mission, Bezirke, Themen, Aktuelles …) hinzufügen,
  ein-/ausblenden und neu sortieren.

Das Resultat: maximale Konsistenz, minimale Friction. Wie bei Apple ist
„weniger Auswahl beim Nutzer" hier ein Feature, kein Bug.

---

## 2 · Tech-Stack

| Schicht         | Wahl                                    | Warum                                              |
| --------------- | --------------------------------------- | -------------------------------------------------- |
| Framework       | **Next.js 14** (App Router)             | Server-Komponenten, Routing, Edge-ready            |
| Sprache         | **TypeScript (strict)**                 | End-to-end Typsicherheit                           |
| Styling         | **Tailwind CSS** + Custom Design-System | Apple-Tokens (True Dark, Glas, Bento-Karten)       |
| Animation       | **Framer Motion**                       | Spring-Physics, Reorder, Scroll-Driven Animations  |
| Icons           | **Lucide React**                        | Klare, konsistente Linien-Icons im Apple-Stil      |
| State / Persist | React Context + `localStorage`          | Backend-frei für Demo; einfach an API zu hängen    |

> Empfehlung Production: für echte Persistenz **Supabase / Postgres + NextAuth**
> oder **Convex**, plus **GSAP ScrollTrigger** für noch raffiniertere
> Scroll-Choreografie.

---

## 3 · Routen-Übersicht

| Route        | Zweck                                                           |
| ------------ | --------------------------------------------------------------- |
| `/`          | Landing-Page · Bento-Grid · Parallax-Hero · Aurora-Backgrounds  |
| `/join`      | iPhone-Style Mitgliedschaft-Flow (4 Schritte)                   |
| `/admin`     | macOS-Window Admin-Bereich (nur Admin-Login)                    |
| `/members`   | Mitgliederbereich — vom Admin konfiguriert                      |

---

## 4 · Demo-Login

| Rolle  | E-Mail                                  | Passwort   |
| ------ | --------------------------------------- | ---------- |
| Admin  | `buero@su-bayern.de`                    | `admin123` |
| Member | wird durch `/join` automatisch angelegt | `demo`     |

Login-Modal öffnet sich beim Klick auf „Anmelden" in der Navigation
(Glassmorphism Overlay).

---

## 5 · Lokale Entwicklung

> **Wichtig:** Erst das Repo klonen und in den Projekt-Ordner wechseln,
> bevor `npm install` läuft. Sonst sucht npm im Home-Verzeichnis.

```bash
git clone https://github.com/felixpflugprivat/su-bayern.git
cd su-bayern
git checkout claude/su-bayern-website-design-QfGjS
npm install
npm run dev        # http://localhost:3000
npm run build      # Production-Build (statischer Export → ./out)
```

## 5b · Online-Deployment (GitHub Pages)

Das Repo enthält einen Workflow unter `.github/workflows/deploy.yml`,
der auf jeden Push nach `main` oder den Feature-Branch automatisch nach
GitHub Pages deployed.

**Einmalige Aktivierung im GitHub-Repo:**

1. **Settings → Pages → Build and deployment → Source:** auf
   `GitHub Actions` stellen.
2. Push (oder „Re-run workflow" im Actions-Tab) auslösen.
3. Live unter **`https://felixpflugprivat.github.io/su-bayern/`**.

Der Build setzt automatisch `basePath = /su-bayern`, wenn die
Environment-Variable `GITHUB_PAGES=true` gesetzt ist (passiert im
Workflow). Lokal bleibt die App auf `/` erreichbar.

---

## 6 · Architektur-Highlights

### Apple-Design-System
- **True Dark Mode** auf reinem `#000000` für maximalen OLED-Kontrast
- **Aurora-Backgrounds** + **Grid-Pattern**-Maske für Tiefe
- **Bento-Karten** mit subtilen Hover-Lifts und Gradient-Borders
- **Text-Gradients** (`text-gradient`, `text-gradient-blue`, `text-gradient-sunrise`)
- **Glassmorphism** Navigation (`backdrop-blur-2xl` + Scroll-Awareness)
- **Spring-Animationen** (Framer Motion) für alles, was sich bewegt

### iPhone-Kauf-Flow (`/join`)
- Step-by-Step Konfigurator mit klickbarem Stepper
- **Schritt 1 — Modell:** Aktiv vs. Förderer, mit animiertem Selected-State
- **Schritt 2 — Bezirk:** 7 Bezirksverbände mit Live-Preview-Pane
- **Schritt 3 — Themen:** Multi-Select Apple-Karten
- **Schritt 4 — Check-out:** Persönliche Daten + Bestellzusammenfassung
- **Success Screen** mit Spring-Bounce-Check, dann Auto-Redirect in den
  Mitgliederbereich

### Admin Master-Control (`/admin`)
- macOS-Fenster mit Traffic-Lights, Sidebar-Navigation und Tab-Animationen
- **Dashboard:** Live-KPIs, animiertes Spark-Line-Diagramm, SVG-Donut-Chart
  über Bezirksverteilung
- **Mitglieder-Widget-Konfigurator:** Bibliothek links, Drag & Drop Canvas
  rechts, Größen-Steuerung (`sm/md/lg/xl`) per Hover-Controls
- **Website Builder:** Sektionen reorderbar, ein-/ausblendbar, neu anlegbar
- **Datei-Manager:** Tabellarische Übersicht, Datei hinzufügen/löschen
- **Formular-Builder:** Field-Editor mit Live-Preview im Apple-Look
- **Mitgliederberichte:** KPIs + neueste Anmeldungen

### Mitgliederbereich (`/members`)
- Rendert die vom Admin konfigurierten Widgets in einem 12-spaltigen Grid
- 8 Widget-Typen: Welcome, Files, News, Events, Stats, Links, Calendar, Media
- Mitglieder können das Layout **nicht** verändern — sie erleben die
  Komposition der Landesgeschäftsstelle

---

## 7 · Datei-Struktur

```
app/
  layout.tsx          # Root Layout, Providers, Navigation
  page.tsx            # Landing
  join/page.tsx       # iPhone-Style Anmeldung
  admin/page.tsx      # macOS-Admin-Shell
  members/page.tsx    # Mitgliederbereich
  globals.css         # Design-Tokens + Komponentenklassen

components/
  Navigation.tsx
  LoginModal.tsx
  Hero.tsx
  Reveal.tsx
  BentoGrid.tsx
  widgets/WidgetRenderer.tsx     # 8 Widget-Typen
  admin/
    DashboardPanel.tsx
    WidgetConfigurator.tsx       # Drag & Drop
    SiteBuilder.tsx
    FormBuilder.tsx
    FileManager.tsx

lib/
  auth.tsx            # AuthProvider + Hardcoded-Admin
  store.tsx           # Widgets, Files, News, Events, Forms (localStorage)
  data.ts             # Bezirke, Interessen, Mitgliedstypen
  providers.tsx
```

---

© 2026 · Konzept & Code für die Schüler Union Bayern.
