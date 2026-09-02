export const LOCALES = ["fr", "en", "ln", "sw", "kg", "lua"] as const;
export type Locale = (typeof LOCALES)[number];

export type I18nText = Partial<Record<Locale, string>> & { fr: string };

export type ServiceStatus = "live" | "soon" | "internal";

export type NewsType = "communique" | "alerte" | "discours" | "appel";

export type TenderStatus = "open" | "closed" | "awarded";

export interface ServiceItem {
  slug: string;
  category: string;
  title: I18nText;
  summary: I18nText;
  body: I18nText;
  icon: string;
  partnerName: string;
  partnerUrl: string | null;
  status: ServiceStatus;
  sortOrder: number;
  featured: boolean;
}

export interface NewsItem {
  slug: string;
  type: NewsType;
  title: I18nText;
  excerpt: I18nText;
  body: I18nText;
  publishedAt: string;
  urgent: boolean;
}

export interface DocumentItem {
  slug: string;
  title: I18nText;
  category: string;
  publishedAt: string;
  fileUrl: string | null;
}

export interface PartnerItem {
  slug: string;
  name: string;
  role: I18nText;
  url: string | null;
  sortOrder: number;
}

export interface TenderItem {
  slug: string;
  title: I18nText;
  status: TenderStatus;
  deadline: string | null;
  excerpt: I18nText;
}

export interface KpiItem {
  key: string;
  label: I18nText;
  value: string;
  hint: I18nText;
  sortOrder: number;
}

export interface ProgramAxis {
  code: string;
  name: I18nText;
  budgetUsd: number;
  share: number;
  projects: number;
  period: string;
}

export interface EquipmentItem {
  key: string;
  quantity: number;
  label: I18nText;
}

export interface OrgPost {
  number: string;
  title: I18nText;
  designation: I18nText;
}

export interface OrgSection {
  slug: string;
  title: I18nText;
  summary: I18nText;
}

export interface SiteCategory {
  key: string;
  countLabel: string;
  title: I18nText;
  sites: string;
  notes: I18nText;
}

export interface FinanceYear {
  year: number;
  rriRevenue: number;
  componentDisbursement: number;
  totalDisbursement: number;
}

export interface SearchHit {
  id: string;
  kind: "page" | "service" | "news" | "document" | "axis";
  slug: string;
  title: string;
  summary: string;
  href: string;
  tags: string[];
}

export interface ContactPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
}
