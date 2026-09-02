import { useTranslation } from "react-i18next";
import { DOCUMENTS } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";

export function DocumentsPage() {
  const { t } = useTranslation();
  const text = useT();
  return (
    <div>
      <PageHero kicker={t("documents.kicker")} title={t("documents.title")} />
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-12">
        {DOCUMENTS.map((doc) => (
          <article key={doc.slug} className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 ring-1 ring-base-300">
            <div>
              <p className="text-xs uppercase tracking-wide text-gold">{doc.category} · {doc.publishedAt}</p>
              <h2 className="mt-1 font-semibold text-navy">{text(doc.title)}</h2>
            </div>
            {doc.fileUrl ? (
              <a className="btn btn-sm rounded-sm bg-navy text-white" href={doc.fileUrl}>
                {t("documents.download")}
              </a>
            ) : (
              <p className="text-sm text-base-content/60">{t("documents.emptyFile")}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
