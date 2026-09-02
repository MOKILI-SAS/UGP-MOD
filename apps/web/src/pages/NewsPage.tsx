import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { NEWS } from "@ugpmod/shared";
import { PageHero } from "@/components/gov/PageHero";
import { useT } from "@/lib/text";
import { NotFoundPage } from "./NotFoundPage";

export function NewsPage() {
  const { t } = useTranslation();
  const text = useT();
  return (
    <div>
      <PageHero kicker={t("news.kicker")} title={t("news.title")} />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-12">
        {NEWS.map((item) => (
          <article key={item.slug} className="border-b border-base-300 pb-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">
              {t(`news.types.${item.type}`)} · {item.publishedAt}
            </p>
            <h2 className="mt-2 font-display text-2xl text-navy">
              <Link to={`/actualites/${item.slug}`}>{text(item.title)}</Link>
            </h2>
            <p className="mt-2 text-base-content/75">{text(item.excerpt)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export function NewsDetailPage() {
  const { t } = useTranslation();
  const text = useT();
  const { slug } = useParams();
  const item = NEWS.find((news) => news.slug === slug);
  if (!item) return <NotFoundPage />;
  return (
    <div>
      <PageHero kicker={t(`news.types.${item.type}`)} title={text(item.title)} lead={item.publishedAt} />
      <article className="mx-auto max-w-3xl px-4 py-12 text-lg leading-relaxed text-base-content/85">
        <p>{text(item.body)}</p>
      </article>
    </div>
  );
}
