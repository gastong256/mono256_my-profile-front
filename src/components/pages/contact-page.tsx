"use client";

import { FormEvent, useRef, useState } from "react";

import { PageContainer } from "@/components/layout/mono256";
import {
  TurnstileWidget,
  type TurnstileWidgetHandle,
} from "@/components/shared/integrations/turnstile-widget";
import { ExternalLink } from "@/components/shared/primitives/external-link";
import { useSystemToast } from "@/components/shared/system/system-toast-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactContent } from "@/content/contact";
import { ApiError } from "@/lib/api/client";
import { submitContactRequest } from "@/lib/api/contact";
import { getPublicTurnstileSiteKey, isTurnstileEnabled } from "@/lib/env";
import type { SystemToastTone } from "@/components/shared/system/system-toast-provider";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type InlineSubmissionFeedback = {
  message: string;
} | null;

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

type ContactRow = {
  label: string;
  value: string;
  href?: string;
};

const contactRows: readonly ContactRow[] = [
  {
    label: "email",
    value: contactContent.channels.email,
    href: `mailto:${contactContent.channels.email}`,
  },
  {
    label: "github",
    value: "github.com/gastong256",
    href: contactContent.channels.github,
  },
  {
    label: "linkedin",
    value: "linkedin.com/in/gastongonzalez256",
    href: contactContent.channels.linkedin,
  },
  {
    label: "location",
    value: contactContent.details.location,
  },
  {
    label: "availability",
    value: contactContent.details.availability,
  },
] as const;

function extractApiErrorMessage(error: ApiError): string | null {
  const { details } = error;

  if (typeof details === "string") {
    return details;
  }

  if (details && typeof details === "object") {
    if ("message" in details && typeof details.message === "string") {
      return details.message;
    }

    if ("detail" in details && typeof details.detail === "string") {
      return details.detail;
    }
  }

  return null;
}

function isCaptchaRelatedError(error: ApiError): boolean {
  const apiMessage = extractApiErrorMessage(error)?.toLowerCase();

  if (!apiMessage) {
    return false;
  }

  return (
    apiMessage.includes("captcha") ||
    apiMessage.includes("turnstile") ||
    apiMessage.includes("token")
  );
}

function buildContactErrorState(
  error: unknown,
  turnstileEnabled: boolean,
  hadCaptchaToken: boolean
): {
  surface: "inline" | "toast";
  toastDedupeKey?: string;
  toastTone?: SystemToastTone;
  toastTitle?: string;
  toastPersist?: boolean;
  message: string;
  shouldResetTurnstile: boolean;
} {
  if (error instanceof ApiError) {
    if (error.status === 400) {
      if (!hadCaptchaToken && turnstileEnabled) {
        return {
          surface: "inline",
          message:
            "Please complete the security check before sending your message.",
          shouldResetTurnstile: false,
        };
      }

      if (turnstileEnabled && isCaptchaRelatedError(error)) {
        return {
          surface: "inline",
          message:
            "The security check expired or could not be verified. Please complete it again and resubmit.",
          shouldResetTurnstile: true,
        };
      }

      return {
        surface: "inline",
        message: "Please review the form fields and try again.",
        shouldResetTurnstile: false,
      };
    }

    if (error.status === 429) {
      return {
        surface: "toast",
        toastDedupeKey: "contact-rate-limit",
        toastTone: "warning",
        toastTitle: "Rate limit reached",
        message:
          "Too many contact attempts were received. Please wait a moment and try again.",
        shouldResetTurnstile: false,
      };
    }

    if (error.status === 503) {
      return {
        surface: "toast",
        toastDedupeKey: "contact-service-unavailable",
        toastTone: "error",
        toastTitle: "Contact service unavailable",
        toastPersist: true,
        message:
          "The contact service is temporarily unavailable. Please try again shortly.",
        shouldResetTurnstile: false,
      };
    }
  }

  return {
    surface: "toast",
    toastDedupeKey: "contact-delivery-failed",
    toastTone: "error",
    toastTitle: "Message delivery failed",
    toastPersist: true,
    message: "The message could not be sent right now. Please try again.",
    shouldResetTurnstile: false,
  };
}

export function ContactPage() {
  const turnstileEnabled = isTurnstileEnabled();
  const turnstileSiteKey = turnstileEnabled
    ? getPublicTurnstileSiteKey()
    : null;
  const { showToast } = useSystemToast();
  const turnstileRef = useRef<TurnstileWidgetHandle | null>(null);
  const [formState, setFormState] =
    useState<ContactFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<InlineSubmissionFeedback>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    if (turnstileEnabled && !captchaToken) {
      setFeedback({
        message:
          "Please complete the security check before sending your message.",
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await submitContactRequest({
        name: formState.name.trim(),
        email: formState.email.trim(),
        subject: formState.subject.trim(),
        message: formState.message.trim(),
        website: formState.website,
        ...(captchaToken ? { captchaToken } : {}),
      });

      setFormState(initialFormState);
      setCaptchaToken(null);
      turnstileRef.current?.reset();
      showToast({
        dedupeKey: "contact-submit-success",
        tone: "success",
        title: "Message sent",
        message: response.message,
      });
    } catch (error) {
      const errorState = buildContactErrorState(
        error,
        turnstileEnabled,
        Boolean(captchaToken)
      );

      if (errorState.shouldResetTurnstile) {
        setCaptchaToken(null);
        turnstileRef.current?.reset();
      }

      if (errorState.surface === "toast") {
        showToast({
          dedupeKey: errorState.toastDedupeKey,
          tone: errorState.toastTone ?? "error",
          title: errorState.toastTitle,
          message: errorState.message,
          persist: errorState.toastPersist,
        });
        setFeedback(null);
      } else {
        setFeedback({
          message: errorState.message,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageContainer width="wide" className="py-16 md:py-24">
      <div className="grid gap-12 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <p className="font-mono text-12 uppercase tracking-eyebrow text-gold">
            {contactContent.page.eyebrow}
          </p>
          <h1 className="mt-3 text-36 font-medium tracking-snug text-ink md:text-48">
            {contactContent.page.title}
          </h1>
          <p className="mt-4 max-w-[36ch] text-16 leading-relaxed text-ink-soft">
            {contactContent.page.lede}
          </p>
        </aside>

        <div className="min-w-0 space-y-10">
          <section aria-labelledby="contact-direct-title">
            <h2
              id="contact-direct-title"
              className="text-22 font-medium tracking-snug text-ink"
            >
              Direct channels
            </h2>
            <ul className="mt-5 max-w-[520px] border-t border-line-soft">
              {contactRows.map((row) => (
                <li
                  key={row.label}
                  className="grid grid-cols-[110px_minmax(0,1fr)] gap-4 border-b border-line-soft py-3"
                >
                  <span className="font-mono text-12 uppercase tracking-mono text-ink-muted">
                    {row.label}
                  </span>
                  {row.href ? (
                    <ExternalLink
                      href={row.href}
                      className="w-fit border-b border-line text-15 text-ink transition-colors duration-base ease-ease hover:border-gold-edge hover:text-ink"
                    >
                      {row.value}
                    </ExternalLink>
                  ) : (
                    <span className="text-15 text-ink">{row.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <form
            className="border border-line-soft bg-surface p-5 md:p-6"
            onSubmit={handleSubmit}
            aria-describedby={feedback ? "contact-feedback" : undefined}
          >
            <div>
              <p className="font-mono text-12 uppercase tracking-eyebrow text-gold">
                {contactContent.form.eyebrow}
              </p>
              <h2 className="mt-3 text-22 font-medium tracking-snug text-ink">
                {contactContent.form.title}
              </h2>
              <p className="mt-2 max-w-prose text-15 leading-relaxed text-ink-soft">
                {contactContent.form.lede}
              </p>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-14 font-medium text-ink"
                >
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formState.name}
                  onChange={(event) =>
                    setFormState((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Your name"
                  minLength={2}
                  maxLength={120}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-14 font-medium text-ink"
                >
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder="you@example.com"
                  maxLength={320}
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="subject"
                className="mb-2 block text-14 font-medium text-ink"
              >
                Subject
              </label>
              <Input
                id="subject"
                name="subject"
                value={formState.subject}
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    subject: event.target.value,
                  }))
                }
                placeholder="Backend architecture consulting"
                minLength={2}
                maxLength={140}
                required
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-2 block text-14 font-medium text-ink"
              >
                Message
              </label>
              <Textarea
                id="message"
                name="message"
                value={formState.message}
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    message: event.target.value,
                  }))
                }
                placeholder="Share your context, constraints, goals, and expected timeline."
                minLength={1}
                maxLength={2000}
                required
              />
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <Input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={(event) =>
                  setFormState((current) => ({
                    ...current,
                    website: event.target.value,
                  }))
                }
              />
            </div>

            <div className="mt-5 border-t border-line-soft pt-5">
              {turnstileEnabled && turnstileSiteKey ? (
                <div className="mb-4 border border-line-faint bg-surface-low p-3">
                  <TurnstileWidget
                    ref={turnstileRef}
                    siteKey={turnstileSiteKey}
                    size="flexible"
                    className="max-w-full"
                    onVerify={(token) => {
                      setCaptchaToken(token);
                      setFeedback(null);
                    }}
                    onExpire={() => {
                      setCaptchaToken(null);
                      setFeedback({
                        message:
                          "The security check expired. Please complete it again before sending your message.",
                      });
                    }}
                    onError={() => {
                      setCaptchaToken(null);
                      showToast({
                        dedupeKey: "turnstile-unavailable",
                        tone: "error",
                        title: "Security check unavailable",
                        message:
                          "The security check could not be loaded. Refresh the page and try again.",
                        persist: true,
                      });
                    }}
                  />
                  <p className="mt-2 text-12 text-ink-muted">
                    {contactContent.form.securityNote}
                  </p>
                </div>
              ) : null}

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div
                  id="contact-feedback"
                  aria-live="polite"
                  className="min-h-5 text-14 font-medium text-warn"
                >
                  {feedback?.message}
                </div>

                <Button
                  type="submit"
                  className="w-full sm:w-auto"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </PageContainer>
  );
}
