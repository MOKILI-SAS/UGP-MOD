import Fuse from "fuse.js";
import type { SearchHit } from "@ugpmod/shared";
import { AXES, DOCUMENTS, NEWS, pickText, SEARCH_PAGES, SERVICES } from "@ugpmod/shared";

function buildIndex(locale: "fr" | "en"): SearchHit[] {
  const lang = locale;
  const pages: SearchHit[] = SEARCH_PAGES.map((page) => ({
    id: `page-${page.slug}`,
    kind: "page",
    slug: page.slug,
    title: pickText(page.title, lang),
    summary: pickText(page.summary, lang),
    href: page.href,
    tags: [...page.tags],
  }));

  const services: SearchHit[] = SERVICES.map((item) => ({
    id: `service-${item.slug}`,
    kind: "service",
    slug: item.slug,
    title: pickText(item.title, lang),
    summary: pickText(item.summary, lang),
    href: `/services/${item.slug}`,
    tags: [item.category, item.partnerName, item.slug],
  }));

  const news: SearchHit[] = NEWS.map((item) => ({
    id: `news-${item.slug}`,
    kind: "news",
    slug: item.slug,
    title: pickText(item.title, lang),
    summary: pickText(item.excerpt, lang),
    href: `/actualites/${item.slug}`,
    tags: [item.type],
  }));

  const docs: SearchHit[] = DOCUMENTS.map((item) => ({
    id: `doc-${item.slug}`,
    kind: "document",
    slug: item.slug,
    title: pickText(item.title, lang),
    summary: item.category,
    href: "/documents",
    tags: [item.category],
  }));

  const axes: SearchHit[] = AXES.map((item) => ({
    id: `axis-${item.code}`,
    kind: "axis",
    slug: item.code,
    title: `${item.code} — ${pickText(item.name, lang)}`,
    summary: `${item.share} % · ${item.projects} projets`,
    href: "/programme",
    tags: [item.code, "axe", "budget"],
  }));

  return [...pages, ...services, ...news, ...docs, ...axes];
}

const engines = {
  fr: new Fuse(buildIndex("fr"), {
    keys: [
      { name: "title", weight: 0.5 },
      { name: "summary", weight: 0.3 },
      { name: "tags", weight: 0.2 },
    ],
    threshold: 0.38,
    ignoreLocation: true,
  }),
  en: new Fuse(buildIndex("en"), {
    keys: [
      { name: "title", weight: 0.5 },
      { name: "summary", weight: 0.3 },
      { name: "tags", weight: 0.2 },
    ],
    threshold: 0.38,
    ignoreLocation: true,
  }),
};

export function searchCatalog(query: string, locale: string): SearchHit[] {
  const term = query.trim();
  if (term.length < 2) return [];
  const engine = locale === "en" ? engines.en : engines.fr;
  return engine.search(term, { limit: 8 }).map((result) => result.item);
}
