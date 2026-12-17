"use client";

import { useEffect } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminCard({
  title,
  children,
  className,
  action,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-[4px] border border-[#E5DFD5] bg-white p-4 sm:p-5 md:p-6",
        className,
      )}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          {title ? (
            <h3 className="font-display text-lg font-semibold text-[#121417]">
              {title}
            </h3>
          ) : (
            <span />
          )}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function AdminInput({
  label,
  className,
  wrapperClassName,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  wrapperClassName?: string;
}) {
  return (
    <label className={cn("block min-w-0 space-y-1.5", wrapperClassName)}>
      {label ? (
        <span className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
          {label}
        </span>
      ) : null}
      <input
        {...props}
        className={cn(
          "w-full min-w-0 rounded-[2px] border border-[#E5DFD5] bg-white px-3 py-2 text-sm text-[#16181D] outline-none transition-colors focus:border-[#B55336]",
          className,
        )}
      />
    </label>
  );
}

export function AdminTextarea({
  label,
  className,
  wrapperClassName,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  wrapperClassName?: string;
}) {
  return (
    <label className={cn("block min-w-0 space-y-1.5", wrapperClassName)}>
      {label ? (
        <span className="text-xs font-medium tracking-wide text-[#5A606B] uppercase">
          {label}
        </span>
      ) : null}
      <textarea
        {...props}
        className={cn(
          "min-h-[96px] w-full min-w-0 resize-y rounded-[2px] border border-[#E5DFD5] bg-white px-3 py-2 text-sm leading-relaxed text-[#16181D] outline-none transition-colors focus:border-[#B55336]",
          className,
        )}
      />
    </label>
  );
}

export function AdminButton({
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
}) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] px-3.5 py-2 text-sm font-semibold transition-colors disabled:opacity-50",
        variant === "primary" &&
          "bg-[#B55336] text-white hover:bg-[#964128]",
        variant === "secondary" &&
          "border border-[#E5DFD5] bg-white text-[#121417] hover:bg-[#F3EFE7]",
        variant === "ghost" &&
          "text-[#5A606B] hover:bg-[#F3EFE7] hover:text-[#121417]",
        variant === "danger" &&
          "border border-[#E5DFD5] bg-white text-[#B55336] hover:bg-[#F5ECE8]",
        className,
      )}
    />
  );
}

/** Full-width field + delete control — avoids collapsed flex textareas */
export function AdminRemovableRow({
  onRemove,
  children,
  className,
}: {
  onRemove: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full items-start gap-2", className)}>
      <div className="min-w-0 flex-1">{children}</div>
      <AdminButton
        type="button"
        variant="danger"
        aria-label="Usuń"
        className="shrink-0 px-2.5"
        onClick={onRemove}
      >
        <Trash2 className="size-4" strokeWidth={1.5} />
      </AdminButton>
    </div>
  );
}

export function LangToggle({
  locale,
  onChange,
}: {
  locale: "pl" | "en";
  onChange: (locale: "pl" | "en") => void;
}) {
  return (
    <div className="inline-flex rounded-[2px] border border-[#E5DFD5] bg-white p-0.5 text-xs font-semibold">
      {(["pl", "en"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          className={cn(
            "rounded-[2px] px-2.5 py-1 uppercase transition-colors",
            locale === code
              ? "bg-[#121417] text-[#F7F5F0]"
              : "text-[#5A606B] hover:text-[#121417]",
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export function StatusBadge({
  tone,
  children,
}: {
  tone: "green" | "amber" | "brick" | "muted";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-[2px] px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase",
        tone === "green" && "bg-[#EBF5F0] text-[#2E7D5B]",
        tone === "amber" && "bg-[#FAF1E6] text-[#B87333]",
        tone === "brick" && "bg-[#F5ECE8] text-[#B55336]",
        tone === "muted" && "bg-[#F3EFE7] text-[#5A606B]",
      )}
    >
      {children}
    </span>
  );
}

export function TipCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-[4px] border border-[#E5DFD5] bg-[#F3EFE7] p-4 text-sm leading-relaxed text-[#5A606B]">
      {children}
    </div>
  );
}

export function Toast({
  message,
  onClose,
}: {
  message: string | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, 4000);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 max-w-sm rounded-[4px] border border-[#E5DFD5] bg-white px-4 py-3 text-sm text-[#121417] shadow-sm"
    >
      <div className="flex items-start gap-3">
        <p className="min-w-0 flex-1">{message}</p>
        <button
          type="button"
          aria-label="Zamknij powiadomienie"
          onClick={onClose}
          className="shrink-0 text-[#A0A7B4] hover:text-[#121417]"
        >
          ×
        </button>
      </div>
    </div>
  );
}
