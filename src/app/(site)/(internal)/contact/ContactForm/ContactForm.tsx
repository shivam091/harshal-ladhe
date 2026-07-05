"use client";

import type { JSX} from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { mixpanelTrack } from "@/lib/mixpanel";
import { getPageInfo } from "@/lib/analytics";
import { readSession } from "@/lib/attribution";
import Button from "@/components/Button";
import IconArrowRight from "@/icons/IconArrowRight";
import { generateEmailFromName, generateFullName } from "@/helpers/fake-data";
import { siteConfig } from "@/config/site";
import { isEntryPath } from "@/utils/correction";
// One status union rather than booleans so contradictory states like submitting + success can't occur.
type ContactFormSubmitStatus = "idle" | "submitting" | "success" | "error";

// Mirrors the API payload so the form state can be posted and persisted as-is.
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
import {
  FormBorder,
  FormControl,
  FormFooter,
  FormGroup,
  FormLabel,
  FormRoot,
  FormTextarea,
  RecaptchaDisclaimer
} from "@/app/(site)/(internal)/contact/ContactForm/ContactForm.styles";

// Lets an unsent message survive an accidental reload or navigation.
const STORAGE_KEY = "contact-form-data";

const EMPTY_FORM: ContactFormData = { name: "", email: "", message: "" };

// Most of the form on screen, so one scrolled past at the edge of the viewport isn't counted as seen.
const SEEN_THRESHOLD = 0.6;

// The same path every time, so the contact funnel lines up with the newsletter form's by event_label.
const CONTACT_PATH = "/contact";

// Mixpanel only, as with the newsletter form; a correction is told apart, since it's a different reason to write.
function trackForm(name: string, fromEntry: boolean, params: Record<string, string | number> = {}): void {
  mixpanelTrack(name, { event_label: CONTACT_PATH, form_source: fromEntry ? "correction" : "contact", ...params });
}

// Page types whose id is an entry's slug, the only pages a contact can be credited to by slug.
const ENTRY_TYPES = new Set(["post", "tutorial", "snippet"]);

/*
  The page that led here and the channel that started the visit, read from the session rather than the referrer,
  since the contact page is often reached a few pages into a visit. Empty where the reader isn't tracked.
*/
function attribution(entry: string | null): Record<string, string> {
  const session = readSession();
  // A correction names its entry outright, which beats guessing from the last page read.
  const correctionSlug = entry ? getPageInfo(entry).entry?.id : undefined;
  const lastSlug = session && ENTRY_TYPES.has(session.lastPageType) ? session.lastPageId : "";
  return {
    origin_page_id: session?.lastPageId || "(landing)",
    attributed_source_page_slug: correctionSlug ?? lastSlug,
    referrer_source_at_contact: session?.source ?? "",
    utm_campaign: session?.campaign ?? ""
  };
}

// Tolerates missing or corrupt storage so a bad saved value never breaks the controlled inputs.
function readStorage(): ContactFormData {
  if (typeof window === "undefined") return EMPTY_FORM;
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<ContactFormData>;
    return {
      name:    parsed.name    ?? "",
      email:   parsed.email   ?? "",
      message: parsed.message ?? ""
    };
  } catch {
    return EMPTY_FORM;
  }
}

// Invisible reCAPTCHA v3 blocks spam without making visitors solve a challenge.
export default function ContactForm(): JSX.Element {
  const { executeRecaptcha } = useGoogleReCaptcha();

  const [namePlaceholder,  setNamePlaceholder]  = useState("");
  const [emailPlaceholder, setEmailPlaceholder] = useState("");
  const [fields,     setFields]     = useState<ContactFormData>(EMPTY_FORM);
  const [status,     setStatus]     = useState<ContactFormSubmitStatus>("idle");
  const [errorMsg,   setErrorMsg]   = useState("");
  // Set when the visitor arrived from an entry's "Suggest a correction" link.
  const [entry,      setEntry]      = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Per visit to the page, so the seen → focused → started → submitted funnel counts each reader once.
  const focusedRef = useRef(false);
  const startedRef = useRef(false);
  // When writing began, so a submission can say how long the message took.
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const observer = new IntersectionObserver(([observed]) => {
      if (!observed.isIntersecting) return;
      observer.disconnect();
      // Read here rather than from state, since the entry param is only put into state after mount.
      trackForm("contact_form_seen", isEntryPath(new URLSearchParams(window.location.search).get("entry")));
    }, { threshold: SEEN_THRESHOLD });
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  // Any field, since reaching the form with the keyboard is as much a step as clicking into it.
  function handleFocus(): void {
    if (focusedRef.current) return;
    focusedRef.current = true;
    trackForm("contact_form_focused", entry !== null);
  }

  // Runs after mount because localStorage and random placeholders would otherwise mismatch the server render.
  useEffect(() => {
    const saved = readStorage();
    const entryParam = new URLSearchParams(window.location.search).get("entry");

    if (isEntryPath(entryParam)) {
      setEntry(entryParam);
      // Never overwrites a draft the visitor already started.
      if (!saved.message) saved.message = `Correction for ${siteConfig.url}${entryParam}:\n\n`;
    }
    setFields(saved);

    const fullName = generateFullName();
    setNamePlaceholder(fullName);
    setEmailPlaceholder(generateEmailFromName(fullName));
  }, []);

  // Persists on every keystroke so nothing typed is lost if the tab closes.
  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    // Once per visit, so the funnel shows how many began writing rather than how many keys they pressed.
    if (!startedRef.current) {
      startedRef.current = true;
      startedAtRef.current = performance.now();
      trackForm("contact_form_started", entry !== null, { form_step: "start", ...attribution(entry) });
    }
    setFields(prev => {
      const next = { ...prev, [name]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  // Token is fetched per submit because reCAPTCHA v3 tokens expire after two minutes.
  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!executeRecaptcha) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const recaptchaToken = await executeRecaptcha("contact_form");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, entry, recaptchaToken })
      });

      if (!res.ok) {
        const data = await res.json() as { error?: string };
        throw new Error(data.error ?? "Submission failed.");
      }

      setStatus("success");
      // Only once the message is accepted, so this counts conversions; a failed attempt is a contact_form_error.
      trackForm("contact_form_submitted", entry !== null, {
        submission_status: "success",
        response_channel: "email",
        ...(startedAtRef.current !== null && { time_to_submit_seconds: Math.round((performance.now() - startedAtRef.current) / 1000) }),
        ...attribution(entry)
      });
      setFields(EMPTY_FORM);
      setEntry(null);
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setStatus("error");
      setErrorMsg(message);
      // The message the reader saw, never what they wrote, so a report can tell a rejected captcha from an outage.
      trackForm("contact_form_error", entry !== null, { error_message: message.slice(0, 100) });
    }
  }, [executeRecaptcha, fields, entry]);

  return (
    <>
      <FormBorder>
        <FormRoot
          ref={formRef}
          id="contact-form"
          aria-label="Contact form"
          onSubmit={handleSubmit}
          onFocus={handleFocus}
        >
          <FormGroup>
            <FormLabel htmlFor="name" data-required>
              Preferred Name
            </FormLabel>
            <FormControl
              type="text"
              id="name"
              name="name"
              placeholder={namePlaceholder}
              autoComplete="name"
              value={fields.name}
              onChange={handleChange}
              required
              aria-required="true"
              disabled={status === "submitting"}
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="email" data-required>
              Email Address
            </FormLabel>
            <FormControl
              type="email"
              id="email"
              name="email"
              placeholder={emailPlaceholder}
              autoComplete="email"
              value={fields.email}
              onChange={handleChange}
              required
              aria-required="true"
              disabled={status === "submitting"}
            />
          </FormGroup>

          <FormGroup>
            <FormLabel htmlFor="message" data-required>
              Message
            </FormLabel>
            <FormTextarea
              id="message"
              name="message"
              rows={6}
              placeholder="Hi Harshal, I wanted to reach out about..."
              value={fields.message}
              onChange={handleChange}
              required
              aria-required="true"
              disabled={status === "submitting"}
            />
          </FormGroup>

          {status === "error" && (
            <p role="alert" aria-live="assertive" style={{ color: "var(--color-fg-danger)", fontSize: "0.875rem" }}>
              {errorMsg}
            </p>
          )}

          {status === "success" && (
            <p role="status" aria-live="polite" style={{ color: "var(--color-fg-success)", fontSize: "0.875rem" }}>
              Message sent! I'll get back to you soon.
            </p>
          )}

          <FormFooter>
            <Button
              type="submit"
              fullWidth
              iconAlign="split"
              iconVariant="boxed"
              iconRight={<IconArrowRight size={18} />}
              loading={status === "submitting"}
            >
              {status === "submitting" ? "Sending…" : "Send Message"}
            </Button>
          </FormFooter>
        </FormRoot>
      </FormBorder>

      <RecaptchaDisclaimer>
        This site is protected by reCAPTCHA and the Google{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>{" "}
        and{" "}
        <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
          Terms of Service
        </a>{" "}
        apply.
      </RecaptchaDisclaimer>
    </>
  );
}

ContactForm.displayName = "ContactForm";
