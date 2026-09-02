import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { isPlaceholderLocale } from "@/i18n";
import { useUiStore } from "@/lib/store";
import { SiteFooter } from "./gov/SiteFooter";
import { SiteHeader } from "./gov/SiteHeader";
import { ServiceDrawer } from "./gov/ServiceDrawer";

export function PublicLayout() {
  const { t } = useTranslation();
  const locale = useUiStore((s) => s.locale);

  return (
    <div className="min-h-screen">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-3 focus:py-2">
        {t("skip")}
      </a>
      <SiteHeader />
      {isPlaceholderLocale(locale) ? (
        <p className="bg-gold/20 px-4 py-2 text-center text-sm text-navy">{t("lang.banner")}</p>
      ) : null}
      <div id="contenu">
        <Outlet />
      </div>
      <SiteFooter />
      <ServiceDrawer />
    </div>
  );
}
