import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "@ugpmod/shared";
import i18n, { isLocale } from "@/i18n";

interface UiState {
  locale: Locale;
  recentSearches: string[];
  serviceSlug: string | null;
  setLocale: (locale: Locale) => void;
  addSearch: (term: string) => void;
  openService: (slug: string | null) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      locale: "fr",
      recentSearches: [],
      serviceSlug: null,
      setLocale: (locale) => {
        void i18n.changeLanguage(locale);
        document.documentElement.lang = locale === "en" ? "en" : "fr";
        set({ locale });
      },
      addSearch: (term) =>
        set((state) => {
          const value = term.trim();
          if (value.length < 2) return state;
          const next = [value, ...state.recentSearches.filter((item) => item !== value)].slice(0, 8);
          return { recentSearches: next };
        }),
      openService: (slug) => set({ serviceSlug: slug }),
    }),
    {
      name: "ugpmod-ui",
      partialize: (state) => ({ locale: state.locale, recentSearches: state.recentSearches }),
      onRehydrateStorage: () => (state) => {
        const locale = state?.locale;
        if (locale && isLocale(locale)) {
          void i18n.changeLanguage(locale);
          document.documentElement.lang = locale === "en" ? "en" : "fr";
        }
      },
    },
  ),
);
