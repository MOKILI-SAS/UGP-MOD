import { useTranslation } from "react-i18next";
import { EQUIPMENT, SITE_CATEGORIES } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function ResultsPage() {
  const { t } = useTranslation();
  const text = useT();

  return (
    <div>
      <PageHero kicker={t("results.kicker")} title={t("results.title")} lead={t("results.lead")} />
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        <section>
          <h2 className="font-display text-2xl text-navy">{t("results.equipment")}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EQUIPMENT.map((item) => (
              <article key={item.key} className="bg-navy p-5 text-white">
                <p className="font-display text-5xl text-gold">{item.quantity}</p>
                <p className="mt-3 text-sm leading-snug text-white/85">{text(item.label)}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <h2 className="font-display text-2xl text-navy">{t("results.sites")}</h2>
          <div className="mt-6 space-y-4">
            {SITE_CATEGORIES.map((category) => (
              <article key={category.key} className="grid gap-4 bg-white p-5 ring-1 ring-base-300 md:grid-cols-[5rem_1fr]">
                <p className="font-display text-3xl text-gold">{category.countLabel}</p>
                <div>
                  <h3 className="font-semibold text-navy">{text(category.title)}</h3>
                  <p className="mt-1 text-sm text-base-content/80">{category.sites}</p>
                  <p className="mt-2 text-sm text-base-content/60">{text(category.notes)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
