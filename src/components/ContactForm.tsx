"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { EditorialReveal } from "@/components/EditorialReveal";
import { PROJECT_TYPES, STUDIO_INFO } from "@/data/studioData";

interface EnquiryData {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
}

/**
 * Contact Enquiry Section.
 * Implements accessible post-interaction validation (:user-invalid + synced
 * aria-invalid + dynamic aria-describedby + single polite live region) and
 * provides an honest email-based fallback because no backend mailer is configured yet.
 */
export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const announceTimerRef = useRef<number | null>(null);
  const announcedFieldRef = useRef<HTMLElement | null>(null);

  const [submittedData, setSubmittedData] = useState<EnquiryData | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync aria-invalid & aria-describedby with :user-invalid without premature errors
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const dirtyState = new WeakMap<Element, { hasInteracted: boolean; hasBlurred: boolean }>();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl || !announcerRef.current) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\s+/g, " ").trim() || "";
      const errorText = errorEl.textContent?.replace(/\s+/g, " ").trim() || "";
      if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
      announcerRef.current.textContent = "";
      announcedFieldRef.current = el;
      announceTimerRef.current = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = labelText
            ? `${labelText}: ${errorText}`
            : errorText;
        }
      }, 450);
    };

    const syncAria = (el: EventTarget | null, announce = false) => {
      if (
        !(el instanceof HTMLInputElement) &&
        !(el instanceof HTMLSelectElement) &&
        !(el instanceof HTMLTextAreaElement)
      ) {
        return;
      }
      if (el.name === "website") return; // honeypot

      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedFieldRef.current === el && announcerRef.current) {
          if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
          announcerRef.current.textContent = "";
        }
      }
    };

    // Start every field at aria-invalid="false" so screen readers never announce errors prematurely
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      if ((el as HTMLInputElement).name !== "website") {
        el.setAttribute("aria-invalid", "false");
      }
    });

    const handleBlur = (e: Event) => {
      const target = e.target;
      if (!supportsUserInvalid && target instanceof HTMLElement && "checkValidity" in target) {
        const input = target as HTMLInputElement;
        const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(input, st);
        if (st.hasInteracted) {
          const valid = input.validity.valid;
          input.classList.toggle("user-invalid-fallback", !valid);
          input.classList.toggle("user-valid-fallback", valid);
        }
      }
      syncAria(target, true);
    };

    const handleInput = (e: Event) => {
      const target = e.target;
      if (!supportsUserInvalid && target instanceof HTMLElement && "checkValidity" in target) {
        const input = target as HTMLInputElement;
        const st = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        dirtyState.set(input, st);
        if (st.hasBlurred) {
          const valid = input.validity.valid;
          input.classList.toggle("user-invalid-fallback", !valid);
          input.classList.toggle("user-valid-fallback", valid);
        }
      }
      if (target instanceof HTMLElement && target.hasAttribute("aria-invalid")) {
        syncAria(target);
      }
    };

    const handleChange = (e: Event) => syncAria(e.target, true);

    const handleInvalid = (e: Event) => {
      const target = e.target;
      if (target instanceof HTMLElement) {
        if (!supportsUserInvalid && "validity" in target) {
          const input = target as HTMLInputElement;
          dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
          input.classList.add("user-invalid-fallback");
          input.classList.remove("user-valid-fallback");
        }
        announced.add(target);
      }
      syncAria(target);
    };

    form.addEventListener("blur", handleBlur, true);
    form.addEventListener("input", handleInput);
    form.addEventListener("change", handleChange, true);
    form.addEventListener("invalid", handleInvalid, true);

    return () => {
      form.removeEventListener("blur", handleBlur, true);
      form.removeEventListener("input", handleInput);
      form.removeEventListener("change", handleChange, true);
      form.removeEventListener("invalid", handleInvalid, true);
      if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    // Honeypot check
    const raw = new FormData(form);
    if (String(raw.get("website") || "").trim() !== "") return;

    // Validate natively; move focus to first invalid field if invalid
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      return;
    }

    const data: EnquiryData = {
      fullName: String(raw.get("fullName") || "").trim(),
      email: String(raw.get("email") || "").trim(),
      phone: String(raw.get("phone") || "").trim(),
      projectType: String(raw.get("projectType") || "").trim(),
      description: String(raw.get("description") || "").trim(),
    };

    setSubmittedData(data);
    setCopied(false);
    if (announcerRef.current) {
      announcerRef.current.textContent =
        "Your enquiry brief is validated and ready to send via email.";
    }
  };

  const buildBriefText = (data: EnquiryData) =>
    [
      `Project Enquiry — AVS° STUDIOS`,
      `Name: ${data.fullName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Project Type: ${data.projectType}`,
      ``,
      `Project Description:`,
      data.description,
    ].join("\n");

  const mailtoHref = submittedData
    ? `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
        `Project Enquiry — ${submittedData.projectType} (${submittedData.fullName})`
      )}&body=${encodeURIComponent(buildBriefText(submittedData))}`
    : `mailto:${STUDIO_INFO.email}`;

  const handleCopyBrief = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedData(null);
    setCopied(false);
    formRef.current?.reset();
    formRef.current?.querySelectorAll("input, select, textarea").forEach((el) => {
      el.classList.remove("user-invalid-fallback", "user-valid-fallback");
      if ((el as HTMLInputElement).name !== "website") {
        el.setAttribute("aria-invalid", "false");
      }
    });
  };

  return (
    <section id="contact" className="border-b border-rule py-20 sm:py-28">
      {/* Single polite live region for blur validation announcements */}
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Studio Details */}
          <EditorialReveal className="lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-subtle mb-4">
              <span className="h-1.5 w-1.5 bg-lime border border-ink/50" aria-hidden="true" />
              <span>[ 07 ] — Project Enquiry</span>
            </div>

            <h2 className="font-sans font-bold uppercase text-ink leading-[0.9] tracking-[-0.045em] text-[clamp(2.5rem,5.8vw,4.6rem)]">
              HAVE SOMETHING IN{" "}
              <span className="font-serif italic font-normal lowercase tracking-[-0.015em]">
                mind?
              </span>
            </h2>

            <p className="mt-5 text-lg sm:text-xl text-ink-muted leading-relaxed max-w-md">
              Let&apos;s make something worth looking at.
            </p>

            {/* Contact Directory */}
            <dl className="mt-10 divide-y divide-rule border-t border-b border-rule">
              <div className="py-5 flex items-start gap-4">
                <Mail className="w-4 h-4 mt-1 text-ink shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="editorial-link text-base font-medium text-ink"
                    >
                      {STUDIO_INFO.email}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <InstagramIcon className="w-4 h-4 mt-1 text-ink shrink-0" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                    Instagram
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={STUDIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link text-base font-medium text-ink"
                    >
                      {STUDIO_INFO.instagramHandle}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="w-4 h-4 mt-1 text-ink shrink-0" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                    Location
                  </dt>
                  <dd className="mt-1 text-base font-medium text-ink">
                    {STUDIO_INFO.locationFull}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Honest integration status */}
            <p className="mt-6 border-l-2 border-plum bg-paper-alt px-4 py-3 text-xs leading-relaxed text-ink-muted">
              <strong className="font-mono uppercase text-[10px] tracking-[0.08em] text-ink block mb-1">
                Direct Email Fallback Active
              </strong>
              This form validates your project brief on the client and prepares
              a ready-to-send email draft for{" "}
              <span className="text-ink font-medium">{STUDIO_INFO.email}</span>{" "}
              until a backend email endpoint is configured. Nothing is silently
              discarded or falsely marked as delivered.
            </p>
          </EditorialReveal>

          {/* Right: Enquiry Form */}
          <EditorialReveal delay={0.1} className="lg:col-span-7">
            <div className="border border-ink/20 bg-paper p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div role="status" className="space-y-6">
                  <div className="inline-flex items-center gap-2 bg-lime text-ink border border-ink/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] font-medium">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Brief Prepared — Ready to Send
                  </div>

                  <div>
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold uppercase tracking-[-0.03em] text-ink">
                      One final step to deliver.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Because no live backend email API is connected yet, your
                      enquiry has <strong className="text-ink">not</strong> been
                      sent automatically. Open it in your email app below or
                      copy the formatted brief and send it to{" "}
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="underline text-ink"
                      >
                        {STUDIO_INFO.email}
                      </a>
                      .
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap border border-rule bg-paper-alt p-4 font-mono text-xs leading-relaxed text-ink overflow-x-auto">
                    {buildBriefText(submittedData)}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-ink text-paper px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.09em] border border-ink hover:bg-lime hover:text-ink transition-colors"
                    >
                      Open Email Draft
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 border border-ink px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.09em] text-ink hover:bg-paper-alt transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Copied Brief
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy Brief
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted hover:text-ink underline underline-offset-4 cursor-pointer"
                    >
                      Start another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  aria-labelledby="contact-form-heading"
                  method="POST"
                  action={`mailto:${STUDIO_INFO.email}`}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="border-b border-rule pb-4 flex items-baseline justify-between gap-4">
                    <h3
                      id="contact-form-heading"
                      className="font-mono text-xs uppercase tracking-[0.1em] text-ink font-medium"
                    >
                      Production Brief Form
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                      Fields marked * required
                    </span>
                  </div>

                  {/* Honeypot anti-spam field */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="website">Leave blank</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="full-name"
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink mb-2"
                      >
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        enterKeyHint="next"
                        placeholder="Your name or brand"
                        data-error="full-name-error"
                        className="studio-input"
                      />
                      <span id="full-name-error" className="studio-error-msg">
                        Please enter your full name (at least 2 characters).
                      </span>
                    </div>

                    {/* Email Address */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="email-address"
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink mb-2"
                      >
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        placeholder="you@example.com"
                        data-error="email-error"
                        className="studio-input"
                      />
                      <span id="email-error" className="studio-error-msg">
                        Enter an email address in the format you@example.com.
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone Number */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="phone-number"
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink mb-2"
                      >
                        Phone Number
                      </label>
                      <span
                        id="phone-hint"
                        className="font-mono text-[10px] text-ink-subtle mb-1.5"
                      >
                        Optional — include country code (e.g. +91)
                      </span>
                      <input
                        id="phone-number"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        pattern="[0-9+\s\(\)\-]{7,20}"
                        placeholder="+91 98765 43210"
                        aria-describedby="phone-hint"
                        data-error="phone-error"
                        className="studio-input"
                      />
                      <span id="phone-error" className="studio-error-msg">
                        Please enter a valid phone number (7–20 digits or symbols).
                      </span>
                    </div>

                    {/* Type of Project */}
                    <div className="flex flex-col">
                      <label
                        htmlFor="project-type"
                        className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink mb-2"
                      >
                        Type of Project <span aria-hidden="true">*</span>
                      </label>
                      <span
                        id="project-type-hint"
                        className="font-mono text-[10px] text-ink-subtle mb-1.5"
                      >
                        Select the closest discipline
                      </span>
                      <select
                        id="project-type"
                        name="projectType"
                        required
                        defaultValue=""
                        aria-describedby="project-type-hint"
                        data-error="project-type-error"
                        className="studio-input appearance-none bg-transparent cursor-pointer"
                      >
                        <option value="" disabled>
                          Select a category…
                        </option>
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <span id="project-type-error" className="studio-error-msg">
                        Please choose a project type from the list.
                      </span>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="flex flex-col">
                    <label
                      htmlFor="project-description"
                      className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink mb-2"
                    >
                      Project Description <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="desc-hint"
                      className="font-mono text-[10px] text-ink-subtle mb-1.5"
                    >
                      Share your concept, shoot dates, location, or deliverables (min. 15 characters).
                    </span>
                    <textarea
                      id="project-description"
                      name="description"
                      rows={5}
                      required
                      minLength={15}
                      maxLength={2000}
                      placeholder="Tell us about what you're building…"
                      aria-describedby="desc-hint"
                      data-error="desc-error"
                      className="studio-input resize-y min-h-[132px]"
                    />
                    <span id="desc-error" className="studio-error-msg">
                      Please share at least 15 characters about your project.
                    </span>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-ink text-paper px-7 py-4 font-mono text-xs uppercase tracking-[0.1em] border border-ink hover:bg-lime hover:text-ink transition-colors cursor-pointer"
                    >
                      Submit Enquiry
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                      Response via {STUDIO_INFO.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
