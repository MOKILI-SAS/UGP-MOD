import { useTranslation } from "react-i18next";
import { TENDERS } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function TendersPage() {
  const { t } = useTranslation();
  const text = useT();
  return (
    <div>
      <PageHero kicker={t("tenders.kicker")} title={t("tenders.title")} lead={t("tenders.lead")} />
      <div className="mx-auto max-w-4xl px-4 py-12">
        {TENDERS.length === 0 ? (
          <p>{t("tenders.none")}</p>
        ) : (
          <div className="space-y-4">
            {TENDERS.map((item) => (
              <article key={item.slug} className="bg-white p-6 ring-1 ring-base-300">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold">
                  {t(`tenders.status.${item.status}`)}
                </p>
                <h2 className="mt-2 font-display text-2xl text-navy">{text(item.title)}</h2>
                <p className="mt-2 text-sm text-base-content/75">{text(item.excerpt)}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
