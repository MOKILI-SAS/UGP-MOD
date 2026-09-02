import { ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SERVICES } from "@ugpmod/shared";
import { useT } from "@/lib/text";
import { useUiStore } from "@/lib/store";

const INTERNAL: Record<string, string> = {
  marches: "/marches",
  documents: "/documents",
  signalement: "/contact?topic=integrite",
  scanners: "/realisations",
  copil: "/a-propos",
};

export function ServiceDrawer() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const text = useT();
  const slug = useUiStore((s) => s.serviceSlug);
  const openService = useUiStore((s) => s.openService);
  const service = SERVICES.find((item) => item.slug === slug);

  if (!service) return null;
  const current = service;

  function close() {
    openService(null);
  }

  function access() {
    if (current.status === "soon") return;
    if (current.status === "internal") {
      close();
      navigate(INTERNAL[current.slug] ?? "/");
      return;
    }
    if (current.partnerUrl) {
      window.open(current.partnerUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-lg rounded-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold">{t("services.partner")}</p>
        <h2 className="font-display mt-1 text-2xl text-navy">{text(current.title)}</h2>
        <p className="mt-3 text-base-content/80">{text(current.body)}</p>
        <p className="mt-4 text-sm text-base-content/60">{current.partnerName}</p>
        <div className="modal-action">
          <button type="button" className="btn btn-ghost rounded-sm" onClick={close}>
            {t("services.close")}
          </button>
          <button
            type="button"
            className="btn rounded-sm bg-navy text-white hover:bg-navy-deep"
            disabled={current.status === "soon"}
            onClick={access}
          >
            {current.status === "soon"
              ? t("services.soon")
              : current.status === "internal"
                ? t("services.internal")
                : t("services.access")}
            {current.status === "live" ? <ExternalLink className="size-4" /> : null}
          </button>
        </div>
      </div>
      <form method="dialog" className="modal-backdrop">
        <button type="button" onClick={close}>
          {t("services.close")}
        </button>
      </form>
    </dialog>
  );
}
