"use client";

import { useEffect, useRef, useState } from "react";

type Errors = Partial<Record<"name" | "contact", string>>;

export default function EnquiryForm({ packages, initial }: { packages: { slug: string; name: string }[]; initial?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const summary = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  // Move focus to the error summary after each failed attempt so screen readers announce it.
  useEffect(() => {
    if (attempt) summary.current?.focus();
  }, [attempt]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const errs: Errors = {};
    if (!String(data.name || "").trim()) errs.name = "Please tell us your name.";
    if (!String(data.contact || "").trim()) errs.contact = "Please give us a way to reach you.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setAttempt((n) => n + 1);
      return;
    }
    setState("sending");
    try {
      const r = await fetch("/api/enquiries", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      setState(r.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent")
    return (
      <div className="notice notice--ok" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h2 className="h3">Thank you, we&apos;ve got your message.</h2>
        <p>We&apos;ll reply within two working days, using the contact method you chose.</p>
      </div>
    );

  const errList = Object.entries(errors);
  return (
    <form className="form" onSubmit={submit} noValidate>
      {errList.length > 0 && (
        <div className="notice notice--error" role="alert" tabIndex={-1} ref={summary}>
          <h2 className="h3">Please check {errList.length === 1 ? "one thing" : `${errList.length} things`}</h2>
          <ul>
            {errList.map(([k, v]) => (
              <li key={k}>
                <a href={`#f-${k}`}>{v}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Field id="name" label="Your name" error={errors.name} autoComplete="name" required />
      <Field id="organisation" label="Organisation" hint="Optional" autoComplete="organization" />
      <Field id="contact" label="Email or phone number" error={errors.contact} autoComplete="email" required />

      <fieldset className="field">
        <legend>How should we contact you?</legend>
        <div className="radios">
          {["Email", "Phone", "Text message", "Video call with BSL interpreter"].map((o, i) => (
            <label key={o} className="check">
              <input type="radio" name="contact_pref" value={o} defaultChecked={i === 0} />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="f-package_slug">What are you interested in?</label>
        <select id="f-package_slug" name="package_slug" defaultValue={initial ?? ""}>
          <option value="">Not sure yet</option>
          {packages.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-access_needs">Access needs for our reply or sessions</label>
        <p className="hint" id="f-access_needs-hint">
          Optional. For example: Easy Read, large print, BSL, step-free venue, extra breaks.
        </p>
        <textarea id="f-access_needs" name="access_needs" rows={3} aria-describedby="f-access_needs-hint" />
      </div>

      <div className="field">
        <label htmlFor="f-message">Anything else?</label>
        <textarea id="f-message" name="message" rows={5} />
      </div>

      {state === "error" && (
        <p className="notice notice--error" role="alert">
          Something went wrong sending your message. Please try again.
        </p>
      )}
      <button className="btn btn--primary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({ id, label, hint, error, ...rest }: { id: string; label: string; hint?: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint && `f-${id}-hint`, error && `f-${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${error ? "field--error" : ""}`}>
      <label htmlFor={`f-${id}`}>
        {label}
        {rest.required && <span className="req"> (required)</span>}
      </label>
      {hint && (
        <p className="hint" id={`f-${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="err" id={`f-${id}-err`}>
          {error}
        </p>
      )}
      <input id={`f-${id}`} name={id} aria-invalid={!!error} aria-describedby={describedBy} {...rest} />
    </div>
  );
}
