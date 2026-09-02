import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { searchCatalog } from "@/lib/search";
import { useUiStore } from "@/lib/store";

interface Props {
  size?: "hero" | "compact";
  initialQuery?: string;
}

export function SearchBox({ size = "compact", initialQuery = "" }: Props) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const locale = useUiStore((s) => s.locale);
  const addSearch = useUiStore((s) => s.addSearch);
  const recent = useUiStore((s) => s.recentSearches);
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const hits = useMemo(() => searchCatalog(query, locale), [query, locale]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function go(term: string, href?: string) {
    const value = term.trim();
    if (value.length < 2) return;
    addSearch(value);
    setOpen(false);
    navigate(href ?? `/recherche?q=${encodeURIComponent(value)}`);
  }

  const hero = size === "hero";

  return (
    <div ref={boxRef} className={`relative ${hero ? "w-full" : "w-full max-w-xl"}`}>
      <label className="sr-only" htmlFor={`search-${size}`}>
        {t("hero.searchLabel")}
      </label>
      <div className={`flex overflow-hidden rounded-sm border-2 border-gold bg-white ${hero ? "shadow-2xl" : "shadow"}`}>
        <Search className="my-auto ml-4 size-5 shrink-0 text-navy" aria-hidden />
        <input
          id={`search-${size}`}
          value={query}
          autoComplete="off"
          placeholder={t("hero.searchPlaceholder")}
          className={`min-w-0 flex-1 bg-transparent px-3 outline-none ${hero ? "h-16 text-lg" : "h-11 text-sm"}`}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              go(query, hits[0]?.href);
            }
          }}
        />
        <button
          type="button"
          className={`bg-navy px-5 font-semibold text-white hover:bg-navy-deep ${hero ? "text-base" : "text-sm"}`}
          onClick={() => go(query)}
        >
          {t("hero.searchSubmit")}
        </button>
      </div>
      {open && (hits.length > 0 || recent.length > 0) ? (
        <ul className="absolute z-30 mt-2 w-full overflow-hidden rounded-sm border border-base-300 bg-white text-left shadow-lg">
          {hits.map((hit) => (
            <li key={hit.id}>
              <button
                type="button"
                className="block w-full px-4 py-3 text-left hover:bg-base-200"
                onClick={() => go(hit.title, hit.href)}
              >
                <span className="block font-semibold text-navy">{hit.title}</span>
                <span className="block text-sm text-base-content/70">{hit.summary}</span>
              </button>
            </li>
          ))}
          {hits.length === 0 && recent.length > 0 ? (
            <li className="px-4 py-2 text-xs uppercase tracking-wide text-base-content/50">{t("search.recent")}</li>
          ) : null}
          {hits.length === 0
            ? recent.map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    className="block w-full px-4 py-2 text-left text-sm hover:bg-base-200"
                    onClick={() => go(term)}
                  >
                    {term}
                  </button>
                </li>
              ))
            : null}
        </ul>
      ) : null}
    </div>
  );
}
