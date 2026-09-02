import type { LucideIcon } from "lucide-react";
import {
  Building2,
  ClipboardList,
  FileStack,
  GraduationCap,
  Landmark,
  Library,
  MonitorSmartphone,
  Scale,
  ScanSearch,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { SERVICES } from "@ugpmod/shared";
import type { ServiceItem } from "@ugpmod/shared";
import { useT } from "@/lib/text";

const ICONS: Record<string, LucideIcon> = {
  MonitorSmartphone,
  FileStack,
  Landmark,
  Building2,
  ClipboardList,
  Library,
  ShieldAlert,
  GraduationCap,
  Scale,
  ScanSearch,
};

const INTERNAL: Record<string, string> = {
  marches: "/marches",
  documents: "/documents",
  signalement: "/contact?topic=integrite",
  scanners: "/realisations",
  copil: "/a-propos",
};

export function ServiceGrid({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { t } = useTranslation();
  const text = useT();
  const items = featuredOnly ? SERVICES.filter((item) => item.featured) : SERVICES;
  const groups = ["systemes", "institutions", "programme"] as const;

  return (
    <div className="space-y-10">
      {groups.map((group) => {
        const cards = items.filter((item) => item.category === group);
        if (cards.length === 0) return null;
        return (
          <div key={group}>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#EE7203] mb-1">
              {t(`services.categories.${group}`)}
            </h3>
            <div className="mt-3 grid gap-5 md:grid-cols-3">
              {cards.map((item) => (
                <ServiceCard key={item.slug} item={item} label={text} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ServiceCard({
  item,
  label,
}: {
  item: ServiceItem;
  label: (value: ServiceItem["title"]) => string;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const Icon = ICONS[item.icon] ?? Landmark;

  function handleClick() {
    if (item.status === "soon") return;
    if (item.status === "internal") {
      navigate(INTERNAL[item.slug] ?? "/");
      return;
    }
    if (item.partnerUrl) {
      window.open(item.partnerUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <article
      onClick={handleClick}
      className={`group flex flex-col justify-between border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 rounded-xl ${
        item.status === "soon"
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer hover:-translate-y-1 hover:border-[#EE7203] hover:shadow-md"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="flex size-12 items-center justify-center bg-[#002D62] text-[#EE7203] rounded-xl group-hover:bg-[#EE7203] group-hover:text-white transition-colors">
            <Icon className="size-6" aria-hidden />
          </span>
          <span className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md ${
            item.status === "live"
              ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
              : item.status === "soon"
              ? "bg-amber-100 text-amber-900 border border-amber-200"
              : "bg-slate-100 text-slate-800 border border-slate-200"
          }`}>
            {item.status === "live" ? t("services.live") : item.status === "soon" ? t("services.soon") : t("brand.unit")}
          </span>
        </div>
        <h3 className="mt-5 font-display text-xl font-bold text-[#002D62] group-hover:text-[#EE7203] transition-colors">
          {label(item.title)}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {label(item.summary)}
        </p>
      </div>

      {item.status !== "soon" && (
        <div className="mt-6 flex items-center justify-end text-[#002D62] group-hover:text-[#EE7203] transition-colors">
          <span className="text-xs font-bold uppercase tracking-wider mr-1.5 group-hover:underline">
            {item.status === "internal" ? t("services.internal") : t("services.access")}
          </span>
          <ArrowRight className="size-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      )}
    </article>
  );
}

