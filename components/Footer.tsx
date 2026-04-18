export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 lg:grid-cols-5 lg:px-8">
        <div className="col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-violet via-aurora-indigo to-aurora-cyan">
              <span className="absolute inset-[2px] rounded-[10px] bg-ink-950/70" />
              <span className="relative text-sm font-black text-white">P</span>
            </span>
            <span className="text-[15px] font-semibold">PflugGroup</span>
          </div>
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/50">
            PflugGroup GmbH — das europäische Betriebssystem für Unternehmen.
            Entwickelt in Bayern. Gehostet in Deutschland. Geliebt weltweit.
          </p>
        </div>

        {[
          {
            title: "Produkt",
            links: ["ERP Core", "PflugOS", "Office Suite", "Copilot", "Preise"],
          },
          {
            title: "Branchen",
            links: ["Fertigung", "Handel", "Finance", "Healthcare", "Bau"],
          },
          {
            title: "Unternehmen",
            links: ["Über uns", "Karriere", "Newsroom", "Kontakt", "Impressum"],
          },
        ].map((col) => (
          <div key={col.title}>
            <div className="text-[12px] font-semibold uppercase tracking-widest text-white/60">
              {col.title}
            </div>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-[13px] text-white/55 transition hover:text-white"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-start justify-between gap-3 px-6 text-[12px] text-white/40 lg:flex-row lg:items-center lg:px-8">
        <span>© {new Date().getFullYear()} PflugGroup GmbH — Alle Rechte vorbehalten.</span>
        <div className="flex gap-5">
          <a href="#" className="hover:text-white">Datenschutz</a>
          <a href="#" className="hover:text-white">AGB</a>
          <a href="#" className="hover:text-white">Status</a>
        </div>
      </div>
    </footer>
  );
}
