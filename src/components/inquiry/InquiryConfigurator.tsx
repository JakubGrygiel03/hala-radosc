"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
} from "lucide-react";
import { useCmsContent } from "@/components/cms/CmsContentProvider";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import {
  buildBriefText,
  emptyInquiry,
  eventTypeOptions,
  labelEventType,
  labelGuestRange,
  resolveSpacePrefill,
  type ExtraNeed,
  type GuestRange,
  type InquiryEventType,
  type InquiryFormData,
} from "@/data/inquiry";
import type { SpaceId } from "@/data/spaces";
import { addInquiryFromForm } from "@/lib/cms-storage";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMailto, cn } from "@/lib/utils";

const INQUIRY_ENDPOINT =
  process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || "/api/inquiry";

type InquiryErrorKey =
  | "eventType"
  | "guestRange"
  | "spaces"
  | "preferredDate"
  | "preferredHours"
  | "fullName"
  | "email"
  | "phone"
  | "consent"
  | "form"
  | "copyFailed";

type FieldErrors = Partial<Record<string, InquiryErrorKey>>;

type Props = {
  className?: string;
  showHeading?: boolean;
};

function resolveEventTypePrefill(
  value: string | null,
): InquiryEventType | null {
  if (!value) return null;
  return eventTypeOptions.some((o) => o.id === value)
    ? (value as InquiryEventType)
    : null;
}

export function InquiryConfigurator({
  className,
  showHeading = true,
}: Props) {
  const { t, locale } = useLanguage();
  const { content } = useCmsContent();
  const contact = content.contact;
  const i = t.inquiry;
  const steps = [
    { id: 1, label: i.steps.event },
    { id: 2, label: i.steps.spaces },
    { id: 3, label: i.steps.contact },
  ] as const;
  const searchParams = useSearchParams();
  const prefillType = resolveEventTypePrefill(searchParams.get("typ"));
  const prefillSpace = resolveSpacePrefill(
    searchParams.get("space") ?? searchParams.get("strefa"),
  );
  const [step, setStep] = useState(1);
  const [data, setData] = useState<InquiryFormData>(() => ({
    ...emptyInquiry,
    eventType: prefillType,
    spaces: prefillSpace ? [prefillSpace] : [],
  }));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverFormMessage, setServerFormMessage] = useState<string | null>(
    null,
  );
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [website, setWebsite] = useState("");
  const [hoursMode, setHoursMode] = useState<"custom" | "allDay" | "flexible">(
    "custom",
  );
  const formStartedAt = useRef(0);

  const errorMessage = (key: InquiryErrorKey | undefined) =>
    key ? i.errors[key] : undefined;
  const formErrorMessage =
    serverFormMessage ?? errorMessage(errors.form);

  const prefillKey = `${prefillType ?? ""}|${prefillSpace ?? ""}`;
  const [prevPrefillKey, setPrevPrefillKey] = useState(prefillKey);

  if (prefillKey !== prevPrefillKey) {
    setPrevPrefillKey(prefillKey);
    const nextEventType = prefillType ?? data.eventType;
    const nextSpaces =
      prefillSpace && !data.spaces.includes(prefillSpace)
        ? [...data.spaces, prefillSpace]
        : data.spaces;
    if (nextEventType !== data.eventType || nextSpaces !== data.spaces) {
      setData((prev) => ({
        ...prev,
        eventType: nextEventType,
        spaces: nextSpaces,
      }));
    }
  }

  useEffect(() => {
    formStartedAt.current = Date.now();
  }, []);

  const [messageLocale, setMessageLocale] = useState(locale);
  if (locale !== messageLocale) {
    setMessageLocale(locale);
    if (serverFormMessage !== null) setServerFormMessage(null);
  }

  const submitData: InquiryFormData = {
    ...data,
    preferredHours:
      hoursMode === "allDay" ? i.hoursAllDayValue : data.preferredHours,
    flexibleHours: hoursMode === "flexible",
  };
  const brief = buildBriefText(submitData, locale);

  function update<K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K],
  ) {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      if (
        key === "consent" ||
        key === "fullName" ||
        key === "email" ||
        key === "phone"
      ) {
        delete next.form;
      }
      return next;
    });
    if (
      key === "consent" ||
      key === "fullName" ||
      key === "email" ||
      key === "phone"
    ) {
      setServerFormMessage(null);
    }
  }

  function toggleSpace(id: SpaceId) {
    setData((prev) => ({
      ...prev,
      spaces: prev.spaces.includes(id)
        ? prev.spaces.filter((s) => s !== id)
        : [...prev.spaces, id],
    }));
    setErrors((prev) => {
      if (!prev.spaces) return prev;
      const next = { ...prev };
      delete next.spaces;
      return next;
    });
  }

  function toggleExtra(id: ExtraNeed) {
    setData((prev) => ({
      ...prev,
      extras: prev.extras.includes(id)
        ? prev.extras.filter((s) => s !== id)
        : [...prev.extras, id],
    }));
  }

  function validateStep(current: number) {
    const nextErrors: FieldErrors = {};
    if (current === 1) {
      if (!data.eventType) nextErrors.eventType = "eventType";
      if (!data.guestRange) nextErrors.guestRange = "guestRange";
    }
    if (current === 2) {
      if (data.spaces.length === 0) {
        nextErrors.spaces = "spaces";
      }
      if (!data.flexibleDate && !data.preferredDate) {
        nextErrors.preferredDate = "preferredDate";
      }
      if (
        hoursMode === "custom" &&
        !data.flexibleHours &&
        !data.preferredHours.trim()
      ) {
        nextErrors.preferredHours = "preferredHours";
      }
    }
    if (current === 3) {
      if (!data.fullName.trim()) nextErrors.fullName = "fullName";
      if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        nextErrors.email = "email";
      }
      if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 9) {
        nextErrors.phone = "phone";
      }
      if (!data.consent) {
        nextErrors.consent = "consent";
      }
    }
    setServerFormMessage(null);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(3, s + 1));
  }

  function goBack() {
    setStep((s) => Math.max(1, s - 1));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!validateStep(3)) return;
    setSubmitting(true);
    try {
      const response = await fetch(INQUIRY_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...submitData,
          locale,
          website,
          formStartedAt: formStartedAt.current,
        }),
      });
      const payload = (await response.json()) as {
        ok: boolean;
        demo?: boolean;
        message?: string;
      };
      if (!response.ok) {
        setServerFormMessage(payload.message ?? null);
        setErrors({ form: "form" });
        return;
      }
      try {
        addInquiryFromForm(submitData, locale);
      } catch {
        /* CMS storage is best-effort alongside the API submit */
      }
      setDemoMode(Boolean(payload.demo));
      setSuccess(true);
    } catch {
      setServerFormMessage(null);
      setErrors({ form: "form" });
    } finally {
      setSubmitting(false);
    }
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setServerFormMessage(null);
      setErrors({ form: "copyFailed" });
    }
  }

  if (success) {
    return (
      <section
        id="konfigurator"
        className={cn("section-anchor bg-warm-white", className)}
      >
        <div className="container-site max-w-3xl">
          <div className="rounded-[2px] border border-border-light bg-paper p-8 text-center md:p-12">
            <CheckCircle2 className="mx-auto size-12 text-amarant" aria-hidden />
            <h2 className="font-display mt-4 text-2xl font-semibold text-ink md:text-3xl">
              {i.successTitle}
            </h2>
            <p className="mt-3 text-muted">
              {demoMode ? i.successDemo : null}
            </p>
            <pre className="mt-6 max-h-64 overflow-auto rounded-[2px] border border-border-light bg-warm-white p-4 text-left text-xs leading-relaxed text-ink whitespace-pre-wrap">
              {brief}
            </pre>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button type="button" onClick={copyBrief} variant="primary">
                {copied ? (
                  <>
                    <Check className="size-4" aria-hidden /> {i.copied}
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden /> {i.copyBrief}
                  </>
                )}
              </Button>
              <Button
                href={buildMailto(contact.email, i.mailtoSubject, brief)}
                variant="secondary"
              >
                <Mail className="size-4" aria-hidden />
                {i.openMailto}
              </Button>
            </div>
            <button
              type="button"
              className="mt-6 text-sm font-medium text-amarant hover:text-amarant-hover"
              onClick={() => {
                setSuccess(false);
                setDemoMode(false);
                setStep(1);
                setData(emptyInquiry);
                formStartedAt.current = Date.now();
              }}
            >
              {i.sendAnother}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="konfigurator"
      className={cn("section-anchor bg-warm-white", className)}
      aria-labelledby={showHeading ? "konfigurator-title" : undefined}
    >
      <div className="container-site">
        {showHeading ? (
          <>
            <SectionHeading
              id="konfigurator-title"
              title={i.heading}
              description={i.description}
            />
          </>
        ) : null}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2px] border border-border-light bg-paper p-5 md:p-8"
            noValidate
          >
            <ol className="mb-8 flex gap-2">
              {steps.map((item) => (
                <li key={item.id} className="flex-1">
                  <div
                    className={cn(
                      "rounded-[2px] border px-3 py-2 text-center text-xs font-semibold md:text-sm",
                      step === item.id
                        ? "border-amarant bg-amarant text-white"
                        : step > item.id
                          ? "border-brick/40 bg-brick/10 text-ink"
                          : "border-border-light bg-warm-white text-muted",
                    )}
                  >
                    {item.label}
                  </div>
                </li>
              ))}
            </ol>

            {step === 1 ? (
              <div className="space-y-8">
                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    {i.whatPlanning}
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {eventTypeOptions.map((option) => {
                      const selected = data.eventType === option.id;
                      const copy = i.eventTypes[option.id];
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => update("eventType", option.id)}
                          className={cn(
                            "rounded-[2px] border p-4 text-left transition-colors duration-200",
                            selected
                              ? "border-amarant bg-amarant/10 ring-1 ring-amarant"
                              : "border-border-light bg-warm-white hover:border-amarant/50 hover:bg-amarant/[0.06]",
                          )}
                        >
                          <span className="block text-sm font-semibold text-ink">
                            {copy.label}
                          </span>
                          <span className="mt-1 block text-xs text-muted">
                            {copy.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.eventType ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errorMessage(errors.eventType)}
                    </p>
                  ) : null}
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    {i.guestCount}
                  </legend>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {(Object.keys(i.guestRanges) as GuestRange[]).map(
                      (rangeId) => {
                      const selected = data.guestRange === rangeId;
                      return (
                        <button
                          key={rangeId}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => update("guestRange", rangeId)}
                          className={cn(
                            "rounded-[2px] border px-3 py-3 text-sm font-semibold transition-colors duration-200",
                            selected
                              ? "border-amarant bg-amarant text-white ring-1 ring-amarant"
                              : "border-border-light bg-warm-white text-ink hover:border-amarant/50 hover:bg-amarant/[0.06]",
                          )}
                        >
                          {i.guestRanges[rangeId]}
                        </button>
                      );
                    },
                    )}
                  </div>
                  {errors.guestRange ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errorMessage(errors.guestRange)}
                    </p>
                  ) : null}
                </fieldset>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-8">
                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    {i.whichSpaces}
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(Object.keys(i.spaceOptions) as SpaceId[]).map(
                      (spaceId) => {
                      const selected = data.spaces.includes(spaceId);
                      return (
                        <label
                          key={spaceId}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3 text-sm font-medium transition-colors duration-200",
                            selected
                              ? "border-amarant bg-amarant/10 ring-1 ring-amarant"
                              : "border-border-light bg-warm-white hover:border-amarant/50 hover:bg-amarant/[0.06]",
                          )}
                          >
                          <input
                            type="checkbox"
                            className="size-4 accent-[var(--color-amarant)]"
                            checked={selected}
                            onChange={() => toggleSpace(spaceId)}
                          />
                          {i.spaceOptions[spaceId]}
                        </label>
                      );
                    },
                    )}
                  </div>
                  {errors.spaces ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errorMessage(errors.spaces)}
                    </p>
                  ) : null}
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    {i.extraSupport}
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {(Object.keys(i.extras) as ExtraNeed[]).map((extraId) => {
                      const selected = data.extras.includes(extraId);
                      return (
                        <label
                          key={extraId}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3 text-sm font-medium transition-colors duration-200",
                            selected
                              ? "border-amarant bg-amarant/10 ring-1 ring-amarant"
                              : "border-border-light bg-warm-white hover:border-amarant/50 hover:bg-amarant/[0.06]",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="size-4 accent-[var(--color-amarant)]"
                            checked={selected}
                            onChange={() => toggleExtra(extraId)}
                          />
                          {i.extras[extraId]}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="text-sm font-semibold text-ink"
                    >
                      {i.preferredDate}
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      disabled={data.flexibleDate}
                      value={data.preferredDate}
                      onChange={(e) => update("preferredDate", e.target.value)}
                      className="mt-2 w-full rounded-[2px] border border-border-light bg-warm-white px-3 py-2.5 text-sm disabled:opacity-50"
                    />
                    {errors.preferredDate ? (
                      <p className="mt-2 text-sm text-amarant" role="alert">
                        {errorMessage(errors.preferredDate)}
                      </p>
                    ) : null}
                  </div>
                  <label className="mt-7 flex cursor-pointer items-center gap-3 rounded-[2px] border border-border-light bg-warm-white px-4 py-3 text-sm font-medium transition-colors duration-200 hover:border-amarant/50 hover:bg-amarant/[0.06]">
                    <input
                      type="checkbox"
                      className="size-4 accent-[var(--color-amarant)]"
                      checked={data.flexibleDate}
                      onChange={(e) => {
                        update("flexibleDate", e.target.checked);
                        if (e.target.checked) update("preferredDate", "");
                      }}
                    />
                    {i.flexibleDate}
                  </label>
                </div>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    {i.preferredHours}
                  </legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(
                      [
                        ["custom", i.hoursModes.custom],
                        ["allDay", i.hoursModes.allDay],
                        ["flexible", i.hoursModes.flexible],
                      ] as const
                    ).map(([mode, label]) => {
                      const active = hoursMode === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => {
                            setHoursMode(mode);
                            setErrors((prev) => {
                              if (!prev.preferredHours) return prev;
                              const next = { ...prev };
                              delete next.preferredHours;
                              return next;
                            });
                            if (mode === "flexible") {
                              update("flexibleHours", true);
                              update("preferredHours", "");
                            } else if (mode === "allDay") {
                              update("flexibleHours", false);
                              update("preferredHours", i.hoursAllDayValue);
                            } else {
                              update("flexibleHours", false);
                              if (
                                data.preferredHours === i.hoursAllDayValue ||
                                data.flexibleHours
                              ) {
                                update("preferredHours", "");
                              }
                            }
                          }}
                          className={cn(
                            "rounded-[2px] border px-3 py-2 text-sm font-medium transition-colors",
                            active
                              ? "border-amarant bg-amarant/10 text-ink ring-1 ring-amarant"
                              : "border-border-light bg-warm-white text-ink hover:border-amarant/50 hover:bg-amarant/[0.06]",
                          )}
                          aria-pressed={active}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {hoursMode === "custom" ? (
                    <input
                      id="preferredHours"
                      type="text"
                      value={data.preferredHours}
                      maxLength={60}
                      onChange={(e) => update("preferredHours", e.target.value)}
                      placeholder={i.hoursPlaceholder}
                      className="mt-3 w-full rounded-[2px] border border-border-light bg-warm-white px-3 py-2.5 text-sm"
                    />
                  ) : null}
                  {errors.preferredHours ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errorMessage(errors.preferredHours)}
                    </p>
                  ) : null}
                </fieldset>

                <label className="flex cursor-pointer items-start gap-3 rounded-[2px] border border-border-light bg-warm-white px-4 py-4 transition-colors duration-200 hover:border-amarant/50 hover:bg-amarant/[0.06]">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-[var(--color-amarant)]"
                    checked={data.siteVisitRequested}
                    onChange={(e) =>
                      update("siteVisitRequested", e.target.checked)
                    }
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ink">
                      {i.siteVisitLabel}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      {i.siteVisitHint}
                    </span>
                  </span>
                </label>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <input
                  id="website"
                  name="website"
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="fullName"
                    label={i.fields.fullName}
                    value={data.fullName}
                    error={errorMessage(errors.fullName)}
                    onChange={(v) => update("fullName", v)}
                    maxLength={120}
                    required
                  />
                  <Field
                    id="organization"
                    label={i.fields.organization}
                    value={data.organization}
                    onChange={(v) => update("organization", v)}
                    maxLength={150}
                  />
                  <Field
                    id="email"
                    label={i.fields.email}
                    type="email"
                    value={data.email}
                    error={errorMessage(errors.email)}
                    onChange={(v) => update("email", v)}
                    maxLength={254}
                    required
                  />
                  <Field
                    id="phone"
                    label={i.fields.phone}
                    type="tel"
                    value={data.phone}
                    error={errorMessage(errors.phone)}
                    onChange={(v) => update("phone", v)}
                    maxLength={30}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="notes"
                    className="text-sm font-semibold text-ink"
                  >
                    {i.fields.notes}
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={data.notes}
                    maxLength={2000}
                    onChange={(e) => update("notes", e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-border-light bg-warm-white px-3 py-2.5 text-sm"
                    placeholder={i.fields.notesPlaceholder}
                  />
                </div>
                <label className="flex items-start gap-3 text-sm text-muted">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-[var(--color-amarant)]"
                    checked={data.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                  />
                  <span>{i.consentBefore}</span>
                </label>
                {errors.consent ? (
                  <p className="text-sm text-amarant" role="alert">
                    {errorMessage(errors.consent)}
                  </p>
                ) : null}
                {formErrorMessage ? (
                  <p className="text-sm text-amarant" role="alert">
                    {formErrorMessage}
                  </p>
                ) : null}
                <p className="text-sm leading-relaxed text-muted">
                  {i.privacyClauseBefore}
                  <Link
                    href="/polityka-prywatnosci"
                    className="font-medium text-amarant hover:text-amarant-hover"
                  >
                    {i.privacyClauseLink}
                  </Link>
                  {i.privacyClauseAfter}
                </p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="secondary"
                onClick={goBack}
                disabled={step === 1}
                className={step === 1 ? "invisible" : undefined}
              >
                <ChevronLeft className="size-4" aria-hidden />
                {i.back}
              </Button>
              {step < 3 ? (
                <Button type="button" onClick={goNext}>
                  {i.next}
                  <ChevronRight className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button type="submit" disabled={submitting}>
                  {submitting ? i.submitting : i.submit}
                </Button>
              )}
            </div>
          </form>

          {(() => {
            const briefRows = [
              {
                label: i.briefLabels.type,
                value: labelEventType(data.eventType, locale),
                filled: Boolean(data.eventType),
              },
              {
                label: i.briefLabels.guests,
                value: labelGuestRange(data.guestRange, locale),
                filled: Boolean(data.guestRange),
              },
              {
                label: i.briefLabels.zones,
                value: data.spaces.length
                  ? data.spaces
                      .map((id) => i.spaceOptions[id] ?? id)
                      .join(", ")
                  : "—",
                filled: data.spaces.length > 0,
              },
              {
                label: i.briefLabels.extras,
                value: data.extras.length
                  ? data.extras.map((id) => i.extras[id] ?? id).join(", ")
                  : "—",
                filled: data.extras.length > 0,
              },
              {
                label: i.briefLabels.date,
                value: data.flexibleDate
                  ? t.common.flexible
                  : data.preferredDate || "—",
                filled: data.flexibleDate || Boolean(data.preferredDate),
              },
              {
                label: i.briefLabels.hours,
                value: submitData.flexibleHours
                  ? t.common.flexible
                  : submitData.preferredHours || "—",
                filled:
                  submitData.flexibleHours ||
                  Boolean(submitData.preferredHours) ||
                  hoursMode === "allDay",
              },
              {
                label: i.briefLabels.siteVisit,
                value: data.siteVisitRequested ? t.common.yes : t.common.no,
                filled: data.siteVisitRequested,
              },
              {
                label: i.briefLabels.contact,
                value: data.fullName || "—",
                filled: Boolean(data.fullName.trim()),
              },
              {
                label: i.briefLabels.email,
                value: data.email || "—",
                filled: Boolean(data.email.trim()),
              },
            ];
            const hasFilledBrief = briefRows.some((row) => row.filled);

            return (
              <aside
                className={cn(
                  "h-fit rounded-[2px] bg-olive-dark p-6 text-white lg:sticky lg:top-24",
                  !hasFilledBrief && !i.responseTime && "hidden lg:block",
                )}
              >
                <p className="font-mono-label text-xs tracking-wide text-white/80">
                  {i.briefTitle}
                </p>
                <dl className="mt-5 space-y-4 text-sm">
                  {briefRows.map((row) => (
                    <BriefRow
                      key={row.label}
                      label={row.label}
                      value={row.value}
                      className={row.filled ? undefined : "hidden lg:block"}
                    />
                  ))}
                </dl>
                {i.responseTime ? (
                  <p className="mt-6 text-xs text-white/75">{i.responseTime}</p>
                ) : null}
              </aside>
            );
          })()}
        </div>
      </div>
    </section>
  );
}

function BriefRow({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("border-b border-white/15 pb-3", className)}>
      <dt className="text-xs text-white/75">{label}</dt>
      <dd className="mt-1 font-medium text-white">{value}</dd>
    </div>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {required ? <span className="text-amarant"> *</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-[2px] border border-border-light bg-warm-white px-3 py-2.5 text-sm"
      />
      {error ? (
        <p className="mt-2 text-sm text-amarant" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
