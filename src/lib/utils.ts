export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Twarde spacje po jednoliterowych przyimkach/spójnikach (PL). */
export function polishOrphans(text: string) {
  const re = /(\s|^)([wziouaWZIOUA])\s+/g;
  return text.replace(re, "$1$2\u00a0").replace(re, "$1$2\u00a0");
}

/** Pełne pierwsze zdanie na kafelku — bez urywania wielokropkiem. */
export function firstSentence(text: string) {
  const trimmed = text.trim();
  const match = trimmed.match(/^[\s\S]*?[.!?…](?=\s|$)/);
  return (match?.[0] ?? trimmed).trim();
}

export function formatPhoneDisplay(phone: string) {
  return phone.replace(/^\+48/, "+48 ").replace(/(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}

export function buildMailto(email: string, subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
