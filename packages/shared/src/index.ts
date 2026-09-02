export * from "./types.js";
export * from "./seed.js";

import type { I18nText, Locale } from "./types.js";

export function pickText(text: I18nText, locale: Locale): string {
  if (locale === "en" && text.en) return text.en;
  return text.fr;
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("fr-CD", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
