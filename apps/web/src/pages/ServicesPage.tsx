import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/gov/PageHero";
import { ServiceGrid } from "@/components/services/ServiceGrid";

export function ServicesPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHero kicker={t("services.kicker")} title={t("services.title")} lead={t("services.lead")} />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <ServiceGrid />
      </div>
    </div>
  );
}
