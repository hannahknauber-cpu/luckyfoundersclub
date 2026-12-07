"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import s from "./site.module.css";
import a from "./apply.module.css";

type Field = "name" | "business" | "interviewSeries" | "email" | "interests";

const STEPS: { field: Field; question: string; description: string }[] = [
  { field: "name", question: "Wie heißt du?", description: "Vor- und Nachname reichen." },
  {
    field: "business",
    question: "Was ist dein Business bzw. deine Business-Idee?",
    description: "Ein paar Sätze genügen: Was machst du, und für wen?",
  },
  {
    field: "interviewSeries",
    question: "Möchtest du Teil der Interview-Serie auf Instagram sein?",
    description: "Ja oder nein, beides ist völlig in Ordnung.",
  },
  {
    field: "email",
    question: "Unter welcher E-Mail-Adresse erreichen wir dich?",
    description: "Hierhin schreiben wir dir für das Kennenlernen.",
  },
  {
    field: "interests",
    question: "Welche Themen rund ums Gründen interessieren dich?",
    description: "Zum Beispiel Finanzierung, Sichtbarkeit, Team oder Personal Branding.",
  },
];

const INTERVIEW_OPTIONS = [
  { label: "Ja, gerne", value: "ja" },
  { label: "Nein, danke", value: "nein" },
] as const;

const TOTAL = STEPS.length;

export default function ApplyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<Record<Field, string>>({
    name: "",
    business: "",
    interviewSeries: "",
    email: "",
    interests: "",
  });
  const fieldRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const current = STEPS[step - 1];
  const update = (field: Field, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  // Beim Schrittwechsel den Fokus ins neue Feld setzen (nicht beim ersten Laden, damit die Handy-Tastatur nicht sofort aufspringt).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    (fieldRef.current ?? headingRef.current)?.focus();
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (step < TOTAL) {
      setStep((n) => n + 1);
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Webhook request failed");
      setSubmitted(true);
      window.scrollTo({ top: 0 });
    } catch {
      setSubmitError("Deine Bewerbung konnte gerade nicht gesendet werden. Deine Antworten sind noch da, versuch es bitte gleich noch einmal.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const firstName = form.name.trim().split(/\s+/)[0];

  if (submitted) {
    return (
      <section className={a.wrapper}>
        <div className={a.done}>
          <h1>{firstName ? `Danke, ${firstName}!` : "Danke!"} Deine Bewerbung ist angekommen.</h1>
          <p>Wir melden uns per E-Mail für ein persönliches Kennenlernen.</p>
          <Link href="/" className={s.btn}>
            Zur Startseite
          </Link>
        </div>
      </section>
    );
  }

  const blocked = isSubmitting || (current.field === "interviewSeries" && !form.interviewSeries);

  return (
    <section className={a.wrapper}>
      <form onSubmit={handleSubmit} className={a.form}>
        <div className={a.progress}>
          <p aria-live="polite">
            Schritt {step} von {TOTAL}
          </p>
          <ol aria-hidden="true">
            {STEPS.map((st, i) => (
              <li key={st.field} className={i < step ? a.stepDone : undefined} />
            ))}
          </ol>
        </div>

        <div className={a.question}>
          <h1 id="apply-q" ref={headingRef} tabIndex={-1}>
            {current.field === "interviewSeries" ? (
              current.question
            ) : (
              <label htmlFor={`apply-${current.field}`}>{current.question}</label>
            )}
          </h1>
          <p id="apply-desc">{current.description}</p>
        </div>

        {current.field === "name" && (
          <input
            ref={fieldRef}
            id="apply-name"
            className={a.input}
            name="name"
            autoComplete="name"
            placeholder="Max Mustermann"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-describedby="apply-desc"
            required
          />
        )}

        {current.field === "business" && (
          <textarea
            ref={fieldRef}
            id="apply-business"
            className={`${a.input} ${a.area}`}
            name="business"
            rows={5}
            placeholder="Ich habe ein Keramikstudio in Stuttgart-West und gebe Kurse für …"
            value={form.business}
            onChange={(e) => update("business", e.target.value)}
            aria-describedby="apply-desc"
            required
          />
        )}

        {current.field === "interviewSeries" && (
          <div className={a.options} role="radiogroup" aria-labelledby="apply-q" aria-describedby="apply-desc">
            {INTERVIEW_OPTIONS.map((o) => (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={form.interviewSeries === o.value}
                className={a.option}
                onClick={() => update("interviewSeries", o.value)}
              >
                <span className={a.radio} aria-hidden="true" />
                {o.label}
              </button>
            ))}
          </div>
        )}

        {current.field === "email" && (
          <input
            ref={fieldRef}
            id="apply-email"
            className={a.input}
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            placeholder="max@beispiel.de"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-describedby="apply-desc"
            required
          />
        )}

        {current.field === "interests" && (
          <>
            <textarea
              ref={fieldRef}
              id="apply-interests"
              className={`${a.input} ${a.area}`}
              name="interests"
              rows={4}
              placeholder="Finanzierung, Sichtbarkeit, Team …"
              value={form.interests}
              onChange={(e) => update("interests", e.target.value)}
              aria-describedby="apply-desc"
              required
            />
            <p className={a.privacy}>
              Deine Angaben verwenden wir nur, um deine Bewerbung zu bearbeiten und mit dir Kontakt aufzunehmen. Mehr dazu
              in unserer <Link href="/impressum#datenschutz">Datenschutzerklärung</Link>.
            </p>
          </>
        )}

        {submitError ? (
          <p className={a.error} role="alert">
            {submitError}
          </p>
        ) : null}

        <div className={a.actions}>
          {step > 1 ? (
            <button
              type="button"
              className={`${s.btn} ${s.btnGhost}`}
              onClick={() => setStep((n) => Math.max(n - 1, 1))}
              disabled={isSubmitting}
            >
              Zurück
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className={s.btn} disabled={blocked}>
            {isSubmitting ? "Wird gesendet …" : step < TOTAL ? "Weiter" : "Bewerbung absenden"}
            {!isSubmitting && <Arrow />}
          </button>
        </div>
      </form>
    </section>
  );
}
