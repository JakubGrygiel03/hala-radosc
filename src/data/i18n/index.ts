import { messages, type Messages } from "./messages";
import type { Locale } from "./types";

export type { Locale } from "./types";
export { LANG_STORAGE_KEY } from "./types";
export { messages, type Messages };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}