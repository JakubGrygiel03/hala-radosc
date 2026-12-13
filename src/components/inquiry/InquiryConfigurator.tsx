"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Mail,
} from "lucide-react";
import {
  buildBriefText,
  emptyInquiry,
  eventTypeOptions,
  extraNeedOptions,
  guestRangeOptions,
  labelEventType,
  labelGuestRange,
  spaceNeedOptions,
  type ExtraNeed,
  type GuestRange,
  type InquiryEventType,
  type InquiryFormData,
} from "@/data/inquiry";
import type { SpaceId } from "@/data/spaces";
import { contact } from "@/data/contact";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMailto, cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Wydarzenie" },
  { id: 2, label: "Przestrzenie" },
  { id: 3, label: "Kontakt" },
] as const;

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
  const searchParams = useSearchParams();
  const prefillType = resolveEventTypePrefill(searchParams.get("typ"));
  const [step, setStep] = useState(1);
  const [data, setData] = useState<InquiryFormData>(() => ({
    ...emptyInquiry,
    eventType: prefillType,
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => buildBriefText(data), [data]);

  function update<K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K],
  ) {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function toggleSpace(id: SpaceId) {
    setData((prev) => ({
      ...prev,
      spaces: prev.spaces.includes(id)
        ? prev.spaces.filter((s) => s !== id)
        : [...prev.spaces, id],
    }));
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
    const nextErrors: Record<string, string> = {};
    if (current === 1) {
      if (!data.eventType) nextErrors.eventType = "Wybierz typ wydarzenia.";
      if (!data.guestRange) nextErrors.guestRange = "Wybierz liczbę gości.";
    }
    if (current === 2) {
      if (data.spaces.length === 0) {
        nextErrors.spaces = "Wybierz przynajmniej jedną strefę.";
      }
      if (!data.flexibleDate && !data.preferredDate) {
        nextErrors.preferredDate =
          "Podaj datę albo zaznacz termin elastyczny.";
      }
    }
    if (current === 3) {
      if (!data.fullName.trim()) nextErrors.fullName = "Podaj imię i nazwisko.";
      if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        nextErrors.email = "Podaj poprawny adres e-mail.";
      }
      if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 9) {
        nextErrors.phone = "Podaj numer telefonu.";
      }
      if (!data.consent) {
        nextErrors.consent = "Wymagana zgoda na kontakt.";
      }
    }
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
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as {
        ok: boolean;
        demo?: boolean;
        message?: string;
      };
      if (!response.ok) {
        setErrors({ form: payload.message ?? "Nie udało się wysłać zapytania." });
        return;
      }
      setDemoMode(Boolean(payload.demo));
      setSuccess(true);
    } catch {
      setErrors({ form: "Błąd połączenia. Spróbuj ponownie lub użyj e-maila." });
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
      setErrors({ form: "Nie udało się skopiować — zaznacz tekst ręcznie." });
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
              Dziękujemy — brief jest gotowy
            </h2>
            <p className="mt-3 text-muted">
              {demoMode
                ? "Tryb demonstracyjny: skopiuj brief lub otwórz go w programie pocztowym. Po wdrożeniu Resend/Web3Forms zapytania trafią prosto na kontakt@halaradosc.pl."
                : contact.responseTime}
            </p>
            <pre className="mt-6 max-h-64 overflow-auto rounded-[2px] border border-border-light bg-warm-white p-4 text-left text-xs leading-relaxed text-ink whitespace-pre-wrap">
              {brief}
            </pre>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button type="button" onClick={copyBrief} variant="primary">
                {copied ? (
                  <>
                    <Check className="size-4" aria-hidden /> Skopiowano
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden /> Skopiuj treść zapytania
                  </>
                )}
              </Button>
              <Button
                href={buildMailto(
                  contact.email,
                  "Zapytanie o wynajem — Hala Radość",
                  brief,
                )}
                variant="secondary"
              >
                <Mail className="size-4" aria-hidden />
                Otwórz w programie pocztowym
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
              }}
            >
              Wyślij kolejne zapytanie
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
      aria-labelledby="konfigurator-title"
    >
      <div className="container-site">
        {showHeading ? (
          <>
            <SectionHeading
              id="konfigurator-title"
              title="Konfigurator zapytania o event"
              description="Trzy krótkie kroki — gotowy brief zamiast pustego maila. Zajmuje około 45 sekund."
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
                    Co planujesz?
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {eventTypeOptions.map((option) => {
                      const selected = data.eventType === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => update("eventType", option.id)}
                          className={cn(
                            "rounded-[2px] border p-4 text-left transition-colors",
                            selected
                              ? "border-amarant bg-amarant/5"
                              : "border-border-light bg-warm-white hover:border-ink/20",
                          )}
                        >
                          <span className="block text-sm font-semibold text-ink">
                            {option.label}
                          </span>
                          <span className="mt-1 block text-xs text-muted">
                            {option.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.eventType ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errors.eventType}
                    </p>
                  ) : null}
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    Szacowana liczba gości
                  </legend>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {guestRangeOptions.map((option) => {
                      const selected = data.guestRange === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            update("guestRange", option.id as GuestRange)
                          }
                          className={cn(
                            "rounded-[2px] border px-3 py-3 text-sm font-semibold",
                            selected
                              ? "border-amarant bg-amarant text-white"
                              : "border-border-light bg-warm-white text-ink hover:border-ink/20",
                          )}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.guestRange ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errors.guestRange}
                    </p>
                  ) : null}
                </fieldset>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-8">
                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    Jakie strefy potrzebujesz?
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {spaceNeedOptions.map((option) => {
                      const selected = data.spaces.includes(option.id);
                      return (
                        <label
                          key={option.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3 text-sm font-medium",
                            selected
                              ? "border-amarant bg-amarant/5"
                              : "border-border-light bg-warm-white",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="size-4 accent-[var(--color-amarant)]"
                            checked={selected}
                            onChange={() => toggleSpace(option.id)}
                          />
                          {option.label}
                        </label>
                      );
                    })}
                  </div>
                  {errors.spaces ? (
                    <p className="mt-2 text-sm text-amarant" role="alert">
                      {errors.spaces}
                    </p>
                  ) : null}
                </fieldset>

                <fieldset>
                  <legend className="text-sm font-semibold text-ink">
                    Dodatkowe wsparcie
                  </legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {extraNeedOptions.map((option) => {
                      const selected = data.extras.includes(option.id);
                      return (
                        <label
                          key={option.id}
                          className={cn(
                            "flex cursor-pointer items-center gap-3 rounded-[2px] border px-4 py-3 text-sm font-medium",
                            selected
                              ? "border-amarant bg-amarant/5"
                              : "border-border-light bg-warm-white",
                          )}
                        >
                          <input
                            type="checkbox"
                            className="size-4 accent-[var(--color-amarant)]"
                            checked={selected}
                            onChange={() => toggleExtra(option.id)}
                          />
                          {option.label}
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
                      Preferowany termin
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
                        {errors.preferredDate}
                      </p>
                    ) : null}
                  </div>
                  <label className="mt-7 flex items-center gap-3 rounded-[2px] border border-border-light bg-warm-white px-4 py-3 text-sm font-medium">
                    <input
                      type="checkbox"
                      className="size-4 accent-[var(--color-amarant)]"
                      checked={data.flexibleDate}
                      onChange={(e) => {
                        update("flexibleDate", e.target.checked);
                        if (e.target.checked) update("preferredDate", "");
                      }}
                    />
                    Termin elastyczny
                  </label>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    id="fullName"
                    label="Imię i nazwisko"
                    value={data.fullName}
                    error={errors.fullName}
                    onChange={(v) => update("fullName", v)}
                    required
                  />
                  <Field
                    id="organization"
                    label="Firma / organizacja"
                    value={data.organization}
                    onChange={(v) => update("organization", v)}
                  />
                  <Field
                    id="email"
                    label="E-mail"
                    type="email"
                    value={data.email}
                    error={errors.email}
                    onChange={(v) => update("email", v)}
                    required
                  />
                  <Field
                    id="phone"
                    label="Telefon"
                    type="tel"
                    value={data.phone}
                    error={errors.phone}
                    onChange={(v) => update("phone", v)}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="notes"
                    className="text-sm font-semibold text-ink"
                  >
                    Uwagi (opcjonalnie)
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={data.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    className="mt-2 w-full rounded-[2px] border border-border-light bg-warm-white px-3 py-2.5 text-sm"
                    placeholder="Np. wizja lokalna, rider techniczny, catering..."
                  />
                </div>
                <label className="flex items-start gap-3 text-sm text-muted">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-[var(--color-amarant)]"
                    checked={data.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                  />
                  <span>
                    Wyrażam zgodę na kontakt w sprawie tego zapytania. Szczegóły
                    w{" "}
                    <a
                      href="/polityka-prywatnosci"
                      className="font-medium text-amarant hover:text-amarant-hover"
                    >
                      Polityce prywatności
                    </a>
                    .
                  </span>
                </label>
                {errors.consent ? (
                  <p className="text-sm text-amarant" role="alert">
                    {errors.consent}
                  </p>
                ) : null}
                {errors.form ? (
                  <p className="text-sm text-amarant" role="alert">
                    {errors.form}
                  </p>
                ) : null}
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
                Wstecz
              </Button>
              {step < 3 ? (
                <Button type="button" onClick={goNext}>
                  Dalej
                  <ChevronRight className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Wysyłanie…" : "Wyślij zapytanie o dostępność"}
                </Button>
              )}
            </div>
          </form>

          <aside className="h-fit rounded-[2px] border border-border-light bg-anthracite p-6 text-paper lg:sticky lg:top-24">
            <p className="font-mono-label text-xs tracking-wide text-brick">
              Twój brief wydarzenia
            </p>
            <dl className="mt-5 space-y-4 text-sm">
              <BriefRow label="Typ" value={labelEventType(data.eventType)} />
              <BriefRow
                label="Goście"
                value={labelGuestRange(data.guestRange)}
              />
              <BriefRow
                label="Strefy"
                value={
                  data.spaces.length
                    ? data.spaces
                        .map(
                          (id) =>
                            spaceNeedOptions.find((s) => s.id === id)?.label ??
                            id,
                        )
                        .join(", ")
                    : "—"
                }
              />
              <BriefRow
                label="Dodatki"
                value={
                  data.extras.length
                    ? data.extras
                        .map(
                          (id) =>
                            extraNeedOptions.find((s) => s.id === id)?.label ??
                            id,
                        )
                        .join(", ")
                    : "—"
                }
              />
              <BriefRow
                label="Termin"
                value={
                  data.flexibleDate
                    ? "elastyczny"
                    : data.preferredDate || "—"
                }
              />
              <BriefRow label="Kontakt" value={data.fullName || "—"} />
              <BriefRow label="E-mail" value={data.email || "—"} />
            </dl>
            <p className="mt-6 text-xs text-muted-dark">
              {contact.responseTime}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function BriefRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-white/10 pb-3">
      <dt className="text-xs text-muted-dark">{label}</dt>
      <dd className="mt-1 font-medium text-paper">{value}</dd>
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
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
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
