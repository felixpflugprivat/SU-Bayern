"use client";

export default function AppMockup() {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-ink-800/70 to-ink-900/90 p-1 shadow-inner-card backdrop-blur-xl">
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.06] bg-ink-950">
        {/* Titlebar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-900/80 px-4 py-3 backdrop-blur">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="mx-auto flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/60">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2l3 6 6 .9-4.5 4.3 1 6.3L12 16.9 6.5 19.5l1-6.3L3 8.9 9 8l3-6z"
                fill="currentColor"
                className="text-aurora-gold"
              />
            </svg>
            pflug.os / workspace / finance
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-aurora-cyan/80" />
            <span className="text-[11px] text-white/40">Live Sync</span>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-12 gap-0">
          {/* Sidebar */}
          <aside className="col-span-3 border-r border-white/[0.05] bg-ink-900/40 p-4">
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5">
              <span className="h-6 w-6 rounded-md bg-gradient-to-br from-aurora-violet to-aurora-cyan" />
              <div className="leading-tight">
                <div className="text-[11px] font-semibold">Acme GmbH</div>
                <div className="text-[10px] text-white/40">Enterprise Plan</div>
              </div>
            </div>
            <ul className="space-y-1 text-[12px] text-white/60">
              {[
                ["Dashboard", true],
                ["Finanzen", false],
                ["Vertrieb", false],
                ["Produktion", false],
                ["HR", false],
                ["Dokumente", false],
                ["Analytics", false],
              ].map(([label, active]) => (
                <li key={label as string}>
                  <div
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                      active
                        ? "bg-white/10 text-white"
                        : "hover:bg-white/5 hover:text-white/80"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                    {label}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border border-white/10 bg-gradient-to-br from-aurora-violet/20 to-aurora-indigo/10 p-3">
              <div className="text-[11px] font-semibold">KI-Copilot</div>
              <div className="mt-1 text-[10px] text-white/50">
                „Optimiere Cashflow für Q4."
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="col-span-9 space-y-4 p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-white/40">
                  Realtime Finance
                </div>
                <div className="text-xl font-semibold">Guten Morgen, Felix.</div>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-white/70">
                  Q4 · 2025
                </span>
                <span className="rounded-full bg-aurora-cyan/10 px-2.5 py-1 text-[11px] text-aurora-cyan">
                  +12.4% MoM
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { k: "Umsatz", v: "€ 24.8M", d: "+8.1%" },
                { k: "Marge", v: "32.4%", d: "+1.2pp" },
                { k: "Aufträge", v: "1.204", d: "+142" },
              ].map((c) => (
                <div
                  key={c.k}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-3 backdrop-blur"
                >
                  <div className="text-[11px] text-white/40">{c.k}</div>
                  <div className="mt-1 text-lg font-semibold">{c.v}</div>
                  <div className="text-[11px] text-aurora-cyan">{c.d}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="relative h-44 overflow-hidden rounded-xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-4">
              <div className="mb-2 flex items-center justify-between text-[11px] text-white/50">
                <span>Liquidität · 12 Monate</span>
                <span className="rounded-full bg-white/5 px-2 py-0.5">
                  Prognose aktiv
                </span>
              </div>
              <svg viewBox="0 0 400 110" className="h-[calc(100%-22px)] w-full">
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="line" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#d946ef" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 80 C 40 60, 70 70, 100 55 S 160 20, 200 35 S 260 70, 300 40 S 360 10, 400 25 L 400 110 L 0 110 Z"
                  fill="url(#area)"
                />
                <path
                  d="M0 80 C 40 60, 70 70, 100 55 S 160 20, 200 35 S 260 70, 300 40 S 360 10, 400 25"
                  fill="none"
                  stroke="url(#line)"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
                <div className="flex items-center justify-between text-[11px] text-white/50">
                  <span>Aktive Module</span>
                  <span className="text-aurora-cyan">12 / 28</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    "Finance",
                    "CRM",
                    "HR",
                    "Prod.",
                    "WMS",
                    "BI",
                    "Docs",
                    "Mail",
                  ].map((m) => (
                    <span
                      key={m}
                      className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-white/70"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/5 bg-gradient-to-br from-aurora-violet/10 to-aurora-cyan/5 p-3">
                <div className="text-[11px] text-white/50">Copilot-Vorschlag</div>
                <div className="mt-1 text-[12px] leading-snug text-white/85">
                  „Ich habe 3 Rechnungen über €82.000 identifiziert, die heute
                  fällig sind. Automatisch begleichen?"
                </div>
                <div className="mt-2 flex gap-2">
                  <button className="rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-ink-950">
                    Ausführen
                  </button>
                  <button className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/70">
                    Später
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
