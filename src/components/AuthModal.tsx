import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone, TriangleAlert, User } from "lucide-react";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { cn } from "../lib/utils";
import { sendToTeam } from "../lib/forms";
import type { LegalType } from "./LegalModal";

export type AuthMode = "login" | "signup";

type AuthModalProps = {
  mode: AuthMode | null;
  onClose: () => void;
  onSwitch: (mode: AuthMode) => void;
  onLegal: (type: LegalType) => void;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;

export function AuthModal({ mode, onClose, onSwitch, onLegal }: AuthModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    setErrors({});
    setStatus("idle");
    setSendError("");
  }, [mode]);

  const isSignup = mode === "signup";
  const title = isSignup ? "Join the Table Club" : "Welcome back";
  const description = isSignup
    ? "Priority tables, 10% off food and member tasting nights."
    : "Tell us your email and our team will send your sign-in details.";

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "loading") return;

    const next: Record<string, string> = {};
    if (isSignup && name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(email.trim())) next.email = "Please enter a valid email address.";
    if (phone.trim().length > 0 && !PHONE_PATTERN.test(phone.trim())) next.phone = "Please enter a valid phone number.";
    setErrors(next);
    setSendError("");
    if (Object.keys(next).length > 0) return;

    setStatus("loading");
    const result = await sendToTeam({
      subject: isSignup ? "Beke website — Table Club sign-up" : "Beke website — Sign-in request",
      from_name: `Beke website (${isSignup ? name.trim() : email.trim()})`,
      name: name.trim() || "Not given",
      email: email.trim(),
      phone: phone.trim() || "Not given",
      request: isSignup ? "Join the Table Club" : "Sign in to the Table Club",
      page: isSignup ? "Sign up form" : "Login form",
    });

    if (result.ok) {
      setStatus("success");
      return;
    }

    setStatus("idle");
    setSendError(result.message);
  };

  return (
    <Modal open={Boolean(mode)} onClose={onClose} title={title} description={description}>
      {status === "success" ? (
        <div className="py-4 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckCircle2 size={28} aria-hidden="true" />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold text-ink-950 dark:text-white">
            {isSignup ? "Your request has reached our team." : "Your sign-in request has reached our team."}
          </h3>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-600 dark:text-ink-400">
            {isSignup
              ? `Thank you, ${name.trim().split(" ")[0]}. Our team will confirm your Table Club place at ${email} within one working day.`
              : `We have your request for ${email}. Our team will send your sign-in details within one working day.`}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button variant="secondary" onClick={onClose}>
              Keep browsing
            </Button>
            <Button href="#contact" onClick={onClose}>
              Talk to our team
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {/* Hidden from people, filled by spam bots. Web3Forms drops those. */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute h-0 w-0 -translate-x-[9999px] opacity-0"
          />

          <div className="space-y-4">
            {isSignup && (
              <div>
                <label htmlFor="auth-name" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                  Full name
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Amina Wanjiru"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "auth-name-error" : undefined}
                    className={cn("field pl-10", errors.name && "field-error")}
                  />
                </div>
                {errors.name && (
                  <p id="auth-name-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                  aria-hidden="true"
                />
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "auth-email-error" : undefined}
                  className={cn("field pl-10", errors.email && "field-error")}
                />
              </div>
              {errors.email && (
                <p id="auth-email-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="auth-phone" className="mb-1.5 block text-sm font-medium text-ink-800 dark:text-ink-200">
                Phone number <span className="font-normal text-ink-500 dark:text-ink-400">(optional)</span>
              </label>
              <div className="relative">
                <Phone
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400"
                  aria-hidden="true"
                />
                <input
                  id="auth-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+254 712 345 678"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "auth-phone-error" : undefined}
                  className={cn("field pl-10", errors.phone && "field-error")}
                />
              </div>
              {errors.phone && (
                <p id="auth-phone-error" className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          {sendError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
            >
              <TriangleAlert size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{sendError}</span>
            </div>
          )}

          <Button type="submit" size="lg" disabled={status === "loading"} className="mt-5 w-full">
            {status === "loading" ? (
              <>
                <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                Please wait…
              </>
            ) : (
              <>
                {isSignup ? "Request to join" : "Send my sign-in request"}
                <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </Button>

          <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-ink-500 dark:text-ink-400">
            This form is a request, not an instant account. Our team confirms by email. We never ask for a password
            here. By continuing you accept our{" "}
            <button
              type="button"
              onClick={() => onLegal("terms")}
              className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400"
            >
              terms
            </button>{" "}
            and{" "}
            <button
              type="button"
              onClick={() => onLegal("privacy")}
              className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400"
            >
              privacy policy
            </button>
            .
          </p>

          <div className="mt-4 border-t border-ink-200/70 pt-4 text-center text-sm text-ink-600 dark:border-white/10 dark:text-ink-400">
            {isSignup ? "Already a member?" : "New to Beke?"}{" "}
            <button
              type="button"
              onClick={() => onSwitch(isSignup ? "login" : "signup")}
              className="font-semibold text-ember-700 underline-offset-2 hover:underline dark:text-ember-400"
            >
              {isSignup ? "Sign in instead" : "Join the Table Club"}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
