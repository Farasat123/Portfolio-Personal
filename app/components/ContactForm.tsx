"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { contactLimits, validateContact, type ContactErrors, type ContactPayload } from "../lib/contact";

type Status = { state: "idle" } | { state: "submitting" } | { state: "success" } | { state: "error"; message: string };

const emptyForm: ContactPayload = { name: "", email: "", subject: "", message: "" };

const fields: {
  name: keyof ContactPayload;
  label: string;
  type?: string;
  autoComplete?: string;
  placeholder: string;
  maxLength: number;
}[] = [
  { name: "name", label: "Name", autoComplete: "name", placeholder: "Your name", maxLength: contactLimits.name.max },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@company.com", maxLength: 254 },
  { name: "subject", label: "Subject", placeholder: "Job opportunity, project, collaboration…", maxLength: contactLimits.subject.max },
];

export default function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [form, setForm] = useState<ContactPayload>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const honeypotRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const onChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...form, [event.target.name]: event.target.value };
    setForm(next);
    if (touched) setErrors(validateContact(next));
    if (status.state === "success" || status.state === "error") setStatus({ state: "idle" });
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const found = validateContact(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company: honeypotRef.current?.value ?? "" }),
      });
      const data: { ok?: boolean; error?: string; errors?: ContactErrors } = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setStatus({ state: "success" });
        setForm(emptyForm);
        setTouched(false);
        setErrors({});
        return;
      }
      if (data.errors) setErrors(data.errors);
      setStatus({ state: "error", message: data.error ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ state: "error", message: "Network error. Check your connection and try again." });
    }
  };

  const mailtoHref = `mailto:${fallbackEmail}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
    form.message ? `${form.message}\n\n${form.name}` : ""
  )}`;
  const submitting = status.state === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="card p-5 sm:p-7" aria-describedby="contact-form-status">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.name === "subject" ? "sm:col-span-2" : undefined}>
            <label htmlFor={`contact-${field.name}`} className="field-label">
              {field.label}
            </label>
            <input
              id={`contact-${field.name}`}
              name={field.name}
              type={field.type ?? "text"}
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              maxLength={field.maxLength}
              value={form[field.name]}
              onChange={onChange}
              required
              aria-invalid={errors[field.name] ? true : undefined}
              aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined}
              className="field"
            />
            {errors[field.name] && (
              <p id={`contact-${field.name}-error`} className="mt-1.5 text-xs text-danger">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}

        <div className="sm:col-span-2">
          <div className="flex items-baseline justify-between">
            <label htmlFor="contact-message" className="field-label">
              Message
            </label>
            <span className="font-mono text-[11px] text-muted" aria-hidden="true">
              {form.message.length}/{contactLimits.message.max}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            placeholder="Tell me a little about the role or project…"
            maxLength={contactLimits.message.max}
            value={form.message}
            onChange={onChange}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className="field resize-y"
          />
          {errors.message && (
            <p id="contact-message-error" className="mt-1.5 text-xs text-danger">
              {errors.message}
            </p>
          )}
        </div>

        {/* Honeypot for bots: hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-company">Company</label>
          <input ref={honeypotRef} id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-6">
        <button type="submit" className="btn-primary w-full sm:w-auto" disabled={submitting}>
          {submitting ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div id="contact-form-status" role="status" aria-live="polite" className="empty:hidden mt-5">
        {status.state === "success" && (
          <p className="flex items-start gap-2.5 rounded-lg border border-success/30 bg-success/10 px-4 py-3 text-sm text-fg">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
            Thanks, your message has been sent. I&apos;ll get back to you soon.
          </p>
        )}
        {status.state === "error" && (
          <div className="flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-fg">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
            <p>
              {status.message}{" "}
              <a href={mailtoHref} className="font-medium text-accent underline underline-offset-4">
                Email me directly
              </a>
              .
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
