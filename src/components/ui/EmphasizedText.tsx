import { Fragment, type ReactNode } from "react";

/** Wraps first matching phrase occurrences in <strong> (paragraph body only). */
export function EmphasizedText({
  text,
  phrases,
}: {
  text: string;
  phrases: string[];
}): ReactNode {
  if (!phrases.length) return text;

  type Part = { value: string; strong: boolean };
  let parts: Part[] = [{ value: text, strong: false }];

  for (const phrase of phrases) {
    if (!phrase) continue;
    const next: Part[] = [];
    for (const part of parts) {
      if (part.strong) {
        next.push(part);
        continue;
      }
      const source = part.value;
      let cursor = 0;
      let index = source.indexOf(phrase);
      if (index === -1) {
        next.push(part);
        continue;
      }
      while (index !== -1) {
        if (index > cursor) {
          next.push({ value: source.slice(cursor, index), strong: false });
        }
        next.push({ value: phrase, strong: true });
        cursor = index + phrase.length;
        index = source.indexOf(phrase, cursor);
      }
      if (cursor < source.length) {
        next.push({ value: source.slice(cursor), strong: false });
      }
    }
    parts = next;
  }

  return parts.map((part, index) =>
    part.strong ? (
      <strong key={`${index}-${part.value.slice(0, 12)}`}>{part.value}</strong>
    ) : (
      <Fragment key={`${index}-${part.value.slice(0, 12)}`}>{part.value}</Fragment>
    ),
  );
}
