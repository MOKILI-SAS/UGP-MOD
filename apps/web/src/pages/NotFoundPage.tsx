import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/gov/PageHero";

export function LegalPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHero kicker={t("footer.legal")} title={t("legal.title")} />
      <p className="mx-auto max-w-3xl px-4 py-12 leading-relaxed">{t("legal.body")}</p>
    </div>
  );
}

export function AccessibilityPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHero kicker={t("footer.a11y")} title={t("a11y.title")} />
      <p className="mx-auto max-w-3xl px-4 py-12 leading-relaxed">{t("a11y.body")}</p>
    </div>
  );
}

export function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHero kicker="404" title={t("notFound.title")} lead={t("notFound.lead")} />
      <div className="mx-auto max-w-3xl px-4 py-12">
        <Link to="/" className="btn rounded-sm bg-navy text-white">
          {t("notFound.home")}
        </Link>
      </div>
    </div>
  );
}
