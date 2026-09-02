import { useTranslation } from "react-i18next";
import { PARTNERS } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function PartnersPage() {
  const { t } = useTranslation();
  const text = useT();
  return (
    <div>
      <PageHero kicker={t("partners.kicker")} title={t("partners.title")} />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-12 md:grid-cols-2">
        {PARTNERS.map((partner) => (
          <article key={partner.slug} className="bg-white p-6 ring-1 ring-base-300">
            <h2 className="font-display text-2xl text-navy">{partner.name}</h2>
            <p className="mt-2 text-sm text-base-content/75">{text(partner.role)}</p>
            {partner.url ? (
              <a className="mt-4 inline-block text-sm font-semibold text-navy underline" href={partner.url} target="_blank" rel="noopener noreferrer">
                {partner.url.replace("https://", "")}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}
