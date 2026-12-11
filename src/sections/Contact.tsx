import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  TriangleAlert,
} from "lucide-react";
import { CONTACT, HOURS } from "../data/content";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import { Button } from "../components/Button";
import { cn } from "../lib/utils";
import { sendToTeam } from "../lib/forms";

type ContactProps = {
  presetSubject: string;
  presetToken: number;
};

const SUBJECTS = [
  "Table reservation",
  "Room booking",
  "Event enquiry",
  "Table Club membership",
  "Bar enquiry",
  "Breakfast booking",
  "General question",
  "Feedback",
];

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "submitting" | "success";

const EMPTY: Fields = { name: "", email: "", subject: "Table reservation", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Please enter your name (at least 2 letters).";
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = "Please enter a valid email, like name@example.com.";
  if (!fields.subject) errors.subject = "Please choose a subject.";
  if (fields.message.trim().length < 10) errors.message = "Please write at least 10 characters so we can help.";
  if (fields.message.trim().length > 600) errors.message = "Please keep your message under 600 characters.";
  return errors;
}

export function Contact({ presetSubject, presetToken }: ContactProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [sendError, setSendError] = useState("");
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    subject: useRef<HTMLSelectElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  useEffect(() => {
    setFields((current) => ({
      ...current,
      subject: SUBJECTS.includes(presetSubject) ? presetSubject : "General question",
    }));
    setStatus("idle");
    setSubmitError("");
    setSendError("");
  }, [presetSubject, presetToken]);

  const update = (key: keyof Fields, value: string) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    if (touched[key]) setErrors(validate(next));
  };

  const blur = (key: keyof Fields) => {
    setTouched((current) => ({ ...current, [key]: true }));
    setErrors(validate(fields));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });
    setSubmitError("");
    setSendError("");

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = (Object.keys(nextErrors) as Array<keyof Fields>)[0];
      refs[firstKey].current?.focus();
      setSubmitError("Your message is not sent yet. Please fix the fields marked in red.");
      return;
    }

    setStatus("submitting");
    const result = await sendToTeam({
      subject: `Beke website — ${fields.subject}`,
      from_name: `Beke website (${fields.name.trim() || "Guest"})`,
      name: fields.name.trim(),
      email: fields.email.trim(),
      enquiry: fields.subject,
      message: fields.message.trim(),
      page: "Contact section",
    });

    if (result.ok) {
      setStatus("success");
      return;
    }

    setStatus("idle");
    setSendError(result.message);
  };

  const reset = () => {
    setFields({ ...EMPTY, subject: SUBJECTS.includes(presetSubject) ? presetSubject : EMPTY.subject });
    setErrors({});
    setTouched({});
    setSubmitError("");
    setSendError("");
    setStatus("idle");
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgba(253,126,20,0.1),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Reservations & enquiries"
            title="Book a table, a room or the whole terrace."
            description="Send a few details and our team will confirm the same day. For a table tonight, please call us directly."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-lift sm:p-8 dark:border-white/10 dark:bg-white/[0.04]">
              {status === "success" ? (
                <div className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                    <CheckCircle2 size={32} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink-950 dark:text-white">
                    Thank you, {fields.name.trim().split(" ")[0]}.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    Your enquiry about <span className="font-medium text-ink-800 dark:text-ink-200">{fields.subject.toLowerCase()}</span>{" "}
                    has reached our team at {CONTACT.email}. We reply within one working day. For urgent bookings, call{" "}
                    <a href={CONTACT.phoneHref} className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400">
                      {CONTACT.phone}
                    </a>
                    .
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button onClick={reset} variant="secondary">
                      Send another message
                    </Button>
                    <Button href={CONTACT.phoneHref}>
                      <Phone size={16} aria-hidden="true" />
                      Call instead
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  {/* Hidden from people, filled by spam bots. Web3Forms drops those. */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="absolute h-0 w-0 -translate-x-[9999px] opacity-0"
                  />
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-ink-950 dark:text-white">Send us a message</h3>
                    <span className="text-[0.7rem] text-ink-500 dark:text-ink-400">Fields marked * are required</span>
                  </div>

                  {(submitError || sendError) && (
                    <div
                      role="alert"
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                    >
                      <TriangleAlert size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>
                        {submitError || sendError}
                        {submitError && <span className="font-semibold"> ({errorCount} fields)</span>}
                      </span>
                    </div>
                  )}

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                        Your name *
                      </label>
                      <input
                        ref={refs.name}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Amina Wanjiru"
                        value={fields.name}
                        onChange={(event) => update("name", event.target.value)}
                        onBlur={() => blur("name")}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={cn("field", errors.name && "field-error")}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                        Email address *
                      </label>
                      <input
                        ref={refs.email}
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={fields.email}
                        onChange={(event) => update("email", event.target.value)}
                        onBlur={() => blur("email")}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={cn("field", errors.email && "field-error")}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                        Subject *
                      </label>
                      <select
                        ref={refs.subject}
                        id="contact-subject"
                        name="subject"
                        value={fields.subject}
                        onChange={(event) => update("subject", event.target.value)}
                        onBlur={() => blur("subject")}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                        className={cn("field pr-9", errors.subject && "field-error")}
                      >
                        {SUBJECTS.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                      {errors.subject && (
                        <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <div className="mb-1.5 flex items-center justify-between">
                        <label htmlFor="contact-message" className="block text-sm font-medium text-ink-800 dark:text-ink-200">
                          Message *
                        </label>
                        <span className="text-[0.7rem] text-ink-500 dark:text-ink-400">{fields.message.length} / 600</span>
                      </div>
                      <textarea
                        ref={refs.message}
                        id="contact-message"
                        name="message"
                        rows={5}
                        maxLength={600}
                        placeholder="Tell us the date, time and number of guests. Add allergies or a special request here."
                        value={fields.message}
                        onChange={(event) => update("message", event.target.value)}
                        onBlur={() => blur("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
                        className={cn("field resize-y", errors.message && "field-error")}
                      />
                      <p id="contact-message-hint" className="mt-1.5 text-xs text-ink-500 dark:text-ink-400">
                        We never share your details. Read our privacy policy for more.
                      </p>
                      {errors.message && (
                        <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                    <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <Send size={16} aria-hidden="true" />
                        </>
                      )}
                    </Button>
                    <p className="text-xs leading-relaxed text-ink-500 dark:text-ink-400" role="status">
                      {status === "submitting" ? "Please wait a moment." : "We answer every message within one working day."}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                  Talk to us directly
                </h3>
                <ul className="mt-4 space-y-1">
                  <li>
                    <a
                      href={CONTACT.phoneHref}
                      className="group flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-ember-50 dark:hover:bg-white/5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                        <Phone size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-ink-500 dark:text-ink-400">Call or WhatsApp</span>
                        <span className="block text-sm font-semibold text-ink-950 dark:text-white">{CONTACT.phone}</span>
                      </span>
                      <ArrowRight size={15} className="ml-auto text-ink-400 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.emailHref}
                      className="group flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-ember-50 dark:hover:bg-white/5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                        <Mail size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-ink-500 dark:text-ink-400">Email</span>
                        <span className="block text-sm font-semibold text-ink-950 dark:text-white">{CONTACT.email}</span>
                      </span>
                      <ArrowRight size={15} className="ml-auto text-ink-400 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACT.mapsHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-ember-50 dark:hover:bg-white/5"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                        <MapPin size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs text-ink-500 dark:text-ink-400">Visit us</span>
                        <span className="block text-sm font-semibold leading-snug text-ink-950 dark:text-white">
                          {CONTACT.address}
                        </span>
                      </span>
                      <ArrowRight size={15} className="ml-auto mt-2 text-ink-400 transition group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex-1 rounded-3xl border border-ink-200/80 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-ember-50 text-ember-600 dark:bg-ember-500/10 dark:text-ember-400">
                    <Clock size={16} aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
                    Opening hours
                  </h3>
                </div>
                <dl className="mt-4 space-y-2.5">
                  {HOURS.map((row) => (
                    <div key={row.day} className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink-200/80 pb-2.5 last:border-0 last:pb-0 dark:border-white/10">
                      <dt className="text-sm text-ink-600 dark:text-ink-400">{row.day}</dt>
                      <dd className="text-sm font-semibold text-ink-950 dark:text-white">{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 rounded-xl bg-ember-50/80 p-3 text-xs leading-relaxed text-ember-900 dark:bg-ember-500/10 dark:text-ember-200">
                  Kitchen last orders are one hour before we close. Breakfast is served from 07:30 on weekdays.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
