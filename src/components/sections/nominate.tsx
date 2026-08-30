"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Plus, Trash2 } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { useMotion } from "@/components/providers/reduced-motion";
import { NOMINATE } from "@/lib/content";
import {
  submitNomination,
  type NominationPayload,
  type Nominee,
  type SessionIdea,
} from "@/lib/submit-nomination";
import { cn } from "@/lib/utils";

type NomineeForm = {
  fullName: string;
  title: string;
  institution: string;
  justification: string;
  contribution: string;
  nomineeEmail: string;
  location: string;
  theme: string;
  link: string;
};
type SessionForm = { type: string; title: string; description: string };

const EMPTY_NOMINEE: NomineeForm = {
  fullName: "",
  title: "",
  institution: "",
  justification: "",
  contribution: "",
  nomineeEmail: "",
  location: "",
  theme: "",
  link: "",
};
const EMPTY_SESSION: SessionForm = { type: "", title: "", description: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_RE = /^https?:\/\/.+/i;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Nominate() {
  const { reducedMotion } = useMotion();
  const [nominees, setNominees] = useState<NomineeForm[]>([{ ...EMPTY_NOMINEE }]);
  const [sessions, setSessions] = useState<SessionForm[]>([]);
  const [submittedByName, setSubmittedByName] = useState("");
  const [submittedByEmail, setSubmittedByEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  function clearError(key: string) {
    setErrors((prev) => (prev[key] ? { ...prev, [key]: "" } : prev));
  }

  function setNominee(i: number, key: keyof NomineeForm, value: string) {
    setNominees((arr) => arr.map((n, idx) => (idx === i ? { ...n, [key]: value } : n)));
    clearError(`nominee-${i}-${key}`);
  }
  function setSession(i: number, key: keyof SessionForm, value: string) {
    setSessions((arr) => arr.map((s, idx) => (idx === i ? { ...s, [key]: value } : s)));
    clearError(`session-${i}-${key}`);
  }

  function validate() {
    const e: Record<string, string> = {};
    nominees.forEach((n, i) => {
      if (!n.fullName.trim()) e[`nominee-${i}-fullName`] = "Full name is required.";
      if (!n.title.trim()) e[`nominee-${i}-title`] = "Title / position is required.";
      if (!n.institution.trim()) e[`nominee-${i}-institution`] = "Institution is required.";
      if (!n.justification.trim()) e[`nominee-${i}-justification`] = "A justification is required.";
      if (!n.contribution.trim())
        e[`nominee-${i}-contribution`] = "A proposed contribution is required.";
      if (n.nomineeEmail && !EMAIL_RE.test(n.nomineeEmail))
        e[`nominee-${i}-nomineeEmail`] = "Enter a valid email address.";
      if (n.link && !URL_RE.test(n.link))
        e[`nominee-${i}-link`] = "Enter a valid URL (starting with http).";
    });
    sessions.forEach((s, i) => {
      if (!s.type) e[`session-${i}-type`] = "Choose a session type.";
      if (!s.title.trim()) e[`session-${i}-title`] = "A session title is required.";
    });
    if (submittedByEmail && !EMAIL_RE.test(submittedByEmail))
      e["submittedByEmail"] = "Enter a valid email address.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const found = validate();
    const keys = Object.keys(found).filter((k) => found[k]);
    if (keys.length > 0) {
      setErrors(found);
      formRef.current?.querySelector<HTMLElement>(`[name="${keys[0]}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const payload: NominationPayload = {
        nominees: nominees.map(
          (n): Nominee => ({
            fullName: n.fullName.trim(),
            title: n.title.trim(),
            institution: n.institution.trim(),
            justification: n.justification.trim(),
            contribution: n.contribution.trim(),
            nomineeEmail: n.nomineeEmail.trim() || undefined,
            location: n.location || undefined,
            theme: n.theme || undefined,
            link: n.link.trim() || undefined,
          }),
        ),
        sessions: sessions.map(
          (s): SessionIdea => ({
            type: s.type,
            title: s.title.trim(),
            description: s.description.trim() || undefined,
          }),
        ),
        submittedByName: submittedByName.trim() || undefined,
        submittedByEmail: submittedByEmail.trim() || undefined,
      };
      await submitNomination(payload);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setNominees([{ ...EMPTY_NOMINEE }]);
    setSessions([]);
    setSubmittedByName("");
    setSubmittedByEmail("");
    setErrors({});
    setStatus("idle");
  }

  return (
    <Panel id="nominate" scheme="bone">
      <SectionHeading
        scheme="bone"
        eyebrow="Help shape the programme"
        index="07"
        title="Nominate a Speaker"
        intro={NOMINATE.intro}
      />

      <div className="mt-12">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.001 : 0.5, ease: EASE }}
              className="rounded-2xl border border-green/30 bg-green/5 px-7 py-16 text-center"
              role="status"
              aria-live="polite"
            >
              <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-green text-bone">
                <CheckCircle2 className="h-8 w-8" strokeWidth={1.5} />
              </span>
              <p className="font-display text-2xl text-ink md:text-3xl">{NOMINATE.success}</p>
              <p className="mx-auto mt-4 max-w-md text-ink-muted">
                The organizing team reviews all nominations. You can submit another below.
              </p>
              <button
                type="button"
                onClick={reset}
                data-cursor="link"
                className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-green"
              >
                Submit another nomination
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              onSubmit={onSubmit}
              noValidate
              initial={false}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {/* Nominees */}
              <div className="space-y-6">
                {nominees.map((n, i) => (
                  <fieldset
                    key={i}
                    className="rounded-2xl border border-bone-line bg-bone-soft p-6 md:p-8"
                  >
                    <legend className="flex w-full items-center justify-between px-1">
                      <span className="font-label text-[11px] text-brass-deep">
                        Nominee {String(i + 1).padStart(2, "0")}
                      </span>
                      {nominees.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setNominees((arr) => arr.filter((_, idx) => idx !== i))}
                          data-cursor="link"
                          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-maroon"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} /> Remove
                        </button>
                      )}
                    </legend>

                    <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
                      <Field name={`nominee-${i}-fullName`} label="Full name" required value={n.fullName} onChange={(e) => setNominee(i, "fullName", e.target.value)} error={errors[`nominee-${i}-fullName`]} />
                      <Field name={`nominee-${i}-title`} label="Title / position" required placeholder="e.g. Professor of …, Director of …" value={n.title} onChange={(e) => setNominee(i, "title", e.target.value)} error={errors[`nominee-${i}-title`]} />
                      <Field name={`nominee-${i}-institution`} label="Institution / affiliation" required className="md:col-span-2" value={n.institution} onChange={(e) => setNominee(i, "institution", e.target.value)} error={errors[`nominee-${i}-institution`]} />
                      <Field name={`nominee-${i}-justification`} label="Justification" required textarea hint="Why is this person a strong fit for the workshop's themes?" className="md:col-span-2" value={n.justification} onChange={(e) => setNominee(i, "justification", e.target.value)} error={errors[`nominee-${i}-justification`]} />
                      <Field name={`nominee-${i}-contribution`} label="Proposed contribution" required textarea hint="What could they contribute — e.g. keynote, panellist, facilitator, working-session lead, or specific topic?" className="md:col-span-2" value={n.contribution} onChange={(e) => setNominee(i, "contribution", e.target.value)} error={errors[`nominee-${i}-contribution`]} />
                      <Field name={`nominee-${i}-nomineeEmail`} label="Nominee email" type="email" hint="Optional — helps the team reach out directly." value={n.nomineeEmail} onChange={(e) => setNominee(i, "nomineeEmail", e.target.value)} error={errors[`nominee-${i}-nomineeEmail`]} />
                      <SelectField name={`nominee-${i}-location`} label="Nominee location" placeholder="Select…" options={NOMINATE.locationOptions} value={n.location} onChange={(e) => setNominee(i, "location", e.target.value)} />
                      <SelectField name={`nominee-${i}-theme`} label="Most relevant theme" placeholder="Select a theme…" options={NOMINATE.themeOptions} value={n.theme} onChange={(e) => setNominee(i, "theme", e.target.value)} className="md:col-span-2" />
                      <Field name={`nominee-${i}-link`} label="Supporting link" type="url" placeholder="https://…" hint="Optional — profile page, CV, or relevant work." className="md:col-span-2" value={n.link} onChange={(e) => setNominee(i, "link", e.target.value)} error={errors[`nominee-${i}-link`]} />
                    </div>
                  </fieldset>
                ))}

                <button
                  type="button"
                  onClick={() => setNominees((arr) => [...arr, { ...EMPTY_NOMINEE }])}
                  data-cursor="link"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-green"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} /> Add another nominee
                </button>
              </div>

              {/* Session suggestions */}
              <div className="space-y-6">
                <div>
                  <p className="font-label text-[11px] text-brass-deep">Suggest a session (optional)</p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                    {NOMINATE.sessionIntro}
                  </p>
                </div>

                {sessions.map((s, i) => (
                  <fieldset
                    key={i}
                    className="rounded-2xl border border-bone-line bg-bone-soft p-6 md:p-8"
                  >
                    <legend className="flex w-full items-center justify-between px-1">
                      <span className="font-label text-[11px] text-brass-deep">
                        Session {String(i + 1).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSessions((arr) => arr.filter((_, idx) => idx !== i))}
                        data-cursor="link"
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-maroon"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} /> Remove
                      </button>
                    </legend>

                    <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
                      <SelectField name={`session-${i}-type`} label="Session type" required options={NOMINATE.sessionTypes} placeholder="Select a type…" value={s.type} onChange={(e) => setSession(i, "type", e.target.value)} error={errors[`session-${i}-type`]} />
                      <Field name={`session-${i}-title`} label="Session title" required value={s.title} onChange={(e) => setSession(i, "title", e.target.value)} error={errors[`session-${i}-title`]} />
                      <Field name={`session-${i}-description`} label="What would it cover?" textarea hint="Optional — outline the focus, format, or who might take part." className="md:col-span-2" value={s.description} onChange={(e) => setSession(i, "description", e.target.value)} />
                    </div>
                  </fieldset>
                ))}

                <button
                  type="button"
                  onClick={() => setSessions((arr) => [...arr, { ...EMPTY_SESSION }])}
                  data-cursor="link"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-green"
                >
                  <Plus className="h-4 w-4" strokeWidth={2} /> Add a session suggestion
                </button>
              </div>

              {/* Submitted by — same card styling as the other groups so boxes align */}
              <div className="rounded-2xl border border-bone-line bg-bone-soft p-6 md:p-8">
                <p className="font-label text-[11px] text-brass-deep">Submitted by (optional)</p>
                <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
                  <Field name="submittedByName" label="Your name" hint="So the team can follow up on the nomination." value={submittedByName} onChange={(e) => setSubmittedByName(e.target.value)} />
                  <Field name="submittedByEmail" label="Your email" type="email" value={submittedByEmail} onChange={(e) => setSubmittedByEmail(e.target.value)} error={errors["submittedByEmail"]} />
                </div>
              </div>

              {/* Sticky action bar — keeps Submit visible at any scroll position */}
              <div className="sticky bottom-3 z-20 mt-4 print:static">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-bone-line bg-bone-soft/95 px-5 py-4 shadow-lg shadow-ink/10 backdrop-blur">
                  <p className="text-sm text-ink-muted">
                    {status === "error" ? (
                      <span role="alert" className="text-maroon">
                        Something went wrong. Please try again.
                      </span>
                    ) : (
                      <>
                        {nominees.length} nominee{nominees.length > 1 ? "s" : ""}
                        {sessions.length > 0 &&
                          ` · ${sessions.length} session${sessions.length > 1 ? "s" : ""}`}{" "}
                        ready
                      </>
                    )}
                  </p>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    data-cursor="link"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-green px-8 py-3.5 text-sm font-semibold text-bone transition-colors duration-200 hover:bg-green-deep disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === "submitting" ? "Submitting…" : "Submit"}
                    {status !== "submitting" && (
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={2}
                      />
                    )}
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </Panel>
  );
}

/* ---- Field primitives ---------------------------------------------------- */

type FieldProps = {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
  textarea?: boolean;
  type?: string;
  placeholder?: string;
  hint?: string;
  className?: string;
};

function Field({
  name,
  label,
  value,
  onChange,
  error,
  required,
  textarea,
  type = "text",
  placeholder,
  hint,
  className,
}: FieldProps) {
  const id = `field-${name}`;
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [hint ? hintId : null, error ? errId : null].filter(Boolean).join(" ") || undefined;

  const base =
    "w-full rounded-lg border bg-bone px-4 py-3 text-ink placeholder:text-[#5b636b] transition-colors duration-200 focus:outline-none focus:border-brass";
  const border = error ? "border-maroon" : "border-bone-line";

  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="mb-2 text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="ml-1 text-maroon" aria-hidden>
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {hint && (
        <p id={hintId} className="mb-2 text-xs leading-relaxed text-ink-muted">
          {hint}
        </p>
      )}
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          placeholder={placeholder}
          className={cn(base, border, "resize-y")}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          placeholder={placeholder}
          className={cn(base, border)}
        />
      )}
      {error && (
        <p id={errId} role="alert" className="mt-2 text-sm text-maroon">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  name,
  label,
  value,
  onChange,
  options,
  placeholder,
  className,
  required,
  error,
}: {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  placeholder?: string;
  className?: string;
  required?: boolean;
  error?: string;
}) {
  const id = `field-${name}`;
  const errId = `${id}-error`;
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="mb-2 text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="ml-1 text-maroon" aria-hidden>
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={cn(
          "w-full cursor-pointer rounded-lg border bg-bone px-4 py-3 text-ink transition-colors duration-200 focus:border-brass focus:outline-none",
          error ? "border-maroon" : "border-bone-line",
        )}
      >
        <option value="">{placeholder ?? "Select…"}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={errId} role="alert" className="mt-2 text-sm text-maroon">
          {error}
        </p>
      )}
    </div>
  );
}
