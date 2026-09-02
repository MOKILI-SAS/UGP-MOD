import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import type { Locale } from "@ugpmod/shared";
import { LOCALES } from "@ugpmod/shared";
import { en, fr } from "./dictionaries";

const PLACEHOLDER: Locale[] = ["ln", "sw", "kg", "lua"];

export const localeMeta: Record<
  Locale,
  { label: string; native: string; placeholder: boolean }
> = {
  fr: { label: "Français", native: "Français", placeholder: false },
  en: { label: "English", native: "English", placeholder: false },
  ln: { label: "Lingala", native: "Lingála", placeholder: true },
  sw: { label: "Swahili", native: "Kiswahili", placeholder: true },
  kg: { label: "Kikongo", native: "Kikongo", placeholder: true },
  lua: { label: "Tshiluba", native: "Tshiluba", placeholder: true },
};

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
    ln: { translation: fr },
    sw: { translation: fr },
    kg: { translation: fr },
    lua: { translation: fr },
  },
  lng: "fr",
  fallbackLng: "fr",
  interpolation: { escapeValue: false },
});

export function isPlaceholderLocale(locale: string): boolean {
  return PLACEHOLDER.includes(locale as Locale);
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export default i18n;
