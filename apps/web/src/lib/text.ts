import type { Locale } from "@ugpmod/shared";
import { pickText } from "@ugpmod/shared";
import type { I18nText } from "@ugpmod/shared";
import { useUiStore } from "./store";

export function useLocale(): Locale {
  return useUiStore((s) => s.locale);
}

export function useT() {
  const locale = useLocale();
  return (text: I18nText) => pickText(text, locale);
}
