export type Nominee = {
  fullName: string;
  title: string;
  institution: string;
  justification: string;
  contribution: string;
  nomineeEmail?: string;
  location?: string;
  theme?: string;
  link?: string;
};

export type SessionIdea = {
  type: string; // Panel | Workshop | Training | Keynote
  title: string;
  description?: string;
};

export type NominationPayload = {
  nominees: Nominee[];
  sessions: SessionIdea[];
  submittedByName?: string;
  submittedByEmail?: string;
};

/** Destination inbox for all nominations / session suggestions. */
export const NOMINATION_EMAIL = "flagship_horizon@hbku.edu.qa";

/**
 * ===========================================================================
 *  SUBMISSION HANDLER — submits in the background; you receive an email.
 * ===========================================================================
 *
 *  Default route: FormSubmit (https://formsubmit.co) — a free form-to-email
 *  relay. The form POSTs here silently (no mail client opens) and FormSubmit
 *  emails the submission to NOMINATION_EMAIL.
 *
 *  ⚠️ ONE-TIME ACTIVATION: the FIRST submission triggers a confirmation email
 *  from FormSubmit to flagship_horizon@hbku.edu.qa. Open it once and click
 *  "Activate Form". After that, every submission is delivered automatically.
 *
 *  Optional override: set NEXT_PUBLIC_N8N_WEBHOOK_URL to send to an n8n Webhook
 *  (→ Google Sheet / email) instead — used automatically when present.
 */
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${NOMINATION_EMAIL}`;

export async function submitNomination(data: NominationPayload): Promise<void> {
  const submittedAt = new Date().toISOString();

  // Preferred override: n8n webhook (raw JSON).
  const webhook = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, submittedAt, source: "hhws-horizon-website" }),
    });
    if (!res.ok) throw new Error(`Submission failed (${res.status})`);
    return;
  }

  // Default: FormSubmit — build a flat, readable set of fields for the email.
  const fields: Record<string, string> = {
    _subject: `HHWS Horizon — Speaker nomination${data.nominees.length > 1 ? "s" : ""}`,
    _template: "table",
    _captcha: "false",
    "Submitted at": submittedAt,
    Nominees: String(data.nominees.length),
    "Session suggestions": String(data.sessions.length),
  };

  data.nominees.forEach((n, i) => {
    const p = `Nominee ${i + 1}`;
    fields[`${p} · Full name`] = n.fullName;
    fields[`${p} · Title / position`] = n.title;
    fields[`${p} · Institution`] = n.institution;
    fields[`${p} · Justification`] = n.justification;
    fields[`${p} · Proposed contribution`] = n.contribution;
    if (n.nomineeEmail) fields[`${p} · Nominee email`] = n.nomineeEmail;
    if (n.location) fields[`${p} · Location`] = n.location;
    if (n.theme) fields[`${p} · Most relevant theme`] = n.theme;
    if (n.link) fields[`${p} · Supporting link`] = n.link;
  });

  data.sessions.forEach((s, i) => {
    const p = `Session ${i + 1}`;
    fields[`${p} · Type`] = s.type;
    fields[`${p} · Title`] = s.title;
    if (s.description) fields[`${p} · Description`] = s.description;
  });

  if (data.submittedByName) fields["Submitted by · name"] = data.submittedByName;
  if (data.submittedByEmail) fields["Submitted by · email"] = data.submittedByEmail;

  const res = await fetch(FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw new Error(`Submission failed (${res.status})`);
}
