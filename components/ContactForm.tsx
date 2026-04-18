"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeader } from "./Section";

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kontakt@pfluggroup.com";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: data.get("name") as string,
      company: data.get("company") as string,
      email: data.get("email") as string,
      size: data.get("size") as string,
      message: data.get("message") as string,
      _subject: "Neue Demo-Anfrage · PflugGroup",
      _captcha: "false",
    };

    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (json.success !== "true" && json.success !== true) {
        throw new Error(json.message || "Fehler beim Senden");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      const subject = encodeURIComponent("Demo-Anfrage · PflugGroup");
      const body = encodeURIComponent(
        `Name: ${payload.name}\nUnternehmen: ${payload.company}\nE-Mail: ${payload.email}\nMitarbeiter: ${payload.size}\n\n${payload.message}`,
      );
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      setStatus("error");
      setErrorMsg(
        "Direktes Senden nicht möglich. Wir öffnen Ihr E-Mail-Programm.",
      );
    }
  }

  return (
    <section id="contact" className="relative py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[10%] top-[20%] h-[40vh] w-[40vw] rounded-full bg-aurora-violet/15 blur-3xl" />
        <div className="absolute right-[5%] bottom-[10%] h-[40vh] w-[40vw] rounded-full bg-aurora-cyan/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Anfrage stellen"
          title={
            <>
              Sprechen Sie mit{" "}
              <span className="text-gradient-aurora">unserem Team.</span>
            </>
          }
          subtitle="Persönlich. Diskret. Innerhalb von 24 Stunden mit einem konkreten Vorschlag für Ihr Unternehmen."
        />

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Side panel */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass rounded-3xl p-7 lg:col-span-2"
          >
            <div className="mb-2 text-xs uppercase tracking-[0.18em] text-white/40">
              Was Sie erwartet
            </div>
            <h3 className="text-2xl font-semibold tracking-tight">
              Kein Vertriebs­ritual.
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-white/60">
              Ein Solution Architect analysiert Ihre Prozesse und zeigt in einer
              persönlichen Session, wie PflugGroup Ihr Unternehmen abbildet — ohne
              Folien, ohne Skripte.
            </p>

            <ul className="mt-6 space-y-3 text-[14px] text-white/75">
              {[
                "Antwort innerhalb von 24 Stunden",
                "NDA auf Wunsch vor dem ersten Call",
                "Live-Walkthrough Ihrer Use-Cases",
                "Pilot in 14 Tagen möglich",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-aurora-cyan shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-[12px] text-white/55">
              Direkt schreiben:{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-aurora-cyan hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.aside>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative overflow-hidden rounded-3xl p-7 lg:col-span-3"
            noValidate
          >
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-aurora-violet to-aurora-cyan shadow-glow">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M5 13l4 4L19 7"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-gradient">
                  Anfrage erhalten.
                </h3>
                <p className="mt-3 max-w-sm text-[15px] text-white/60">
                  Vielen Dank. Ein Solution Architect meldet sich innerhalb von
                  24 Stunden persönlich bei Ihnen.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-[13px] text-white/80 transition hover:bg-white/10"
                >
                  Weitere Anfrage stellen
                </button>
              </motion.div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field
                    label="Name"
                    name="name"
                    placeholder="Felix Pflug"
                    required
                  />
                  <Field
                    label="Unternehmen"
                    name="company"
                    placeholder="Acme GmbH"
                    required
                  />
                  <Field
                    label="Geschäfts­E-Mail"
                    name="email"
                    type="email"
                    placeholder="felix@acme.de"
                    required
                  />
                  <SelectField
                    label="Mitarbeiter"
                    name="size"
                    options={[
                      "Bitte wählen",
                      "1 – 50",
                      "51 – 250",
                      "251 – 1.000",
                      "1.001 – 5.000",
                      "> 5.000",
                    ]}
                  />
                </div>

                <Field
                  label="Worum geht es?"
                  name="message"
                  textarea
                  placeholder="Beschreiben Sie kurz Ihre aktuelle Systemlandschaft und Ihre Ziele."
                  required
                />

                <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] text-white/40">
                    Mit dem Absenden akzeptieren Sie unsere{" "}
                    <a href="#" className="text-white/60 hover:text-white">
                      Datenschutz­bestimmungen
                    </a>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-ink-950 shadow-glow transition hover:shadow-[0_0_80px_-10px_rgba(139,92,246,0.9)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span className="absolute inset-0 -z-10 bg-gradient-to-r from-aurora-violet via-aurora-indigo to-aurora-cyan opacity-0 transition group-hover:opacity-100" />
                    <span className="transition group-hover:text-white">
                      {status === "loading" ? "Wird gesendet…" : "Anfrage senden"}
                    </span>
                    {status !== "loading" && (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="transition group-hover:translate-x-1 group-hover:text-white"
                      >
                        <path
                          d="M5 12h14M13 5l7 7-7 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {status === "error" && (
                  <p className="mt-4 rounded-lg border border-aurora-fuchsia/30 bg-aurora-fuchsia/10 px-3 py-2 text-[12px] text-aurora-fuchsia">
                    {errorMsg}
                  </p>
                )}
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const Cls =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[14px] text-white placeholder-white/30 outline-none transition focus:border-aurora-cyan/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-aurora-cyan/15";
  return (
    <label className={`block ${textarea ? "mt-4 sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.12em] text-white/50">
        {label}
        {required && <span className="ml-1 text-aurora-cyan">·</span>}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          placeholder={placeholder}
          rows={4}
          className={Cls}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          placeholder={placeholder}
          className={Cls}
        />
      )}
    </label>
  );
}

function SelectField({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.12em] text-white/50">
        {label}
      </span>
      <div className="relative">
        <select
          name={name}
          className="w-full appearance-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[14px] text-white outline-none transition focus:border-aurora-cyan/60 focus:bg-white/[0.06] focus:ring-4 focus:ring-aurora-cyan/15"
          defaultValue={options[0]}
        >
          {options.map((o, i) => (
            <option key={o} value={i === 0 ? "" : o} className="bg-ink-900">
              {o}
            </option>
          ))}
        </select>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-white/40"
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </label>
  );
}
