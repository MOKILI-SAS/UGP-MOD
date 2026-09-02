import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SearchBox } from "@/components/gov/SearchBox";
import { PageHero } from "@/components/gov/PageHero";
import { searchCatalog } from "@/lib/search";
import { useUiStore } from "@/lib/store";

export function SearchPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const locale = useUiStore((s) => s.locale);
  const query = params.get("q") ?? "";
  const hits = useMemo(() => searchCatalog(query, locale), [query, locale]);

  return (
    <div>
      <PageHero kicker={t("nav.search")} title={t("search.title")} lead={query} />
      <div className="mx-auto max-w-3xl px-4 py-10">
        <SearchBox initialQuery={query} />
        <ul className="mt-8 space-y-4">
          {hits.map((hit) => (
            <li key={hit.id} className="border-b border-base-300 pb-4">
              <Link to={hit.href} className="font-semibold text-navy hover:underline">
                {hit.title}
              </Link>
              <p className="text-sm text-base-content/70">{hit.summary}</p>
            </li>
          ))}
        </ul>
        {query.length >= 2 && hits.length === 0 ? <p className="mt-8">{t("search.empty")}</p> : null}
      </div>
    </div>
  );
}
