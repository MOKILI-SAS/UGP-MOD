import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import * as yup from "yup";
import {
  AXES,
  DOCUMENTS,
  EQUIPMENT,
  FINANCE_YEARS,
  INSTITUTION,
  KPIS,
  MISSIONS_FR,
  NEWS,
  ORG_POSTS,
  ORG_SECTIONS,
  PARTNERS,
  SEARCH_PAGES,
  SERVICES,
  SITE_CATEGORIES,
  TENDERS,
  TOTAL_BUDGET_USD,
} from "@ugpmod/shared";
import { getPool, isDbReady } from "./db.js";

// Validation MOKILI des Variables d'Environnement
const envSchema = yup.object({
  PORT: yup.number().default(4000),
  CORS_ORIGIN: yup.string().default("http://localhost:5173"),
  NODE_ENV: yup.string().oneOf(["development", "production", "test"]).default("development"),
});

const env = envSchema.validateSync(process.env, { stripUnknown: true });

const contactSchema = yup.object({
  name: yup.string().trim().min(2).max(180).required(),
  email: yup.string().trim().email().required(),
  topic: yup.string().trim().oneOf(["information", "marche", "integrite", "presse", "autre"]).required(),
  message: yup.string().trim().min(12).max(4000).required(),
  website: yup.string().max(0),
});

function parseJson<T>(value: unknown, fallback: T): T {
  if (typeof value === "string") {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return (value as T) ?? fallback;
}

const app = express();

// Middlewares Sécurité MOKILI
app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
  }),
);

// Limiteur Global (MOKILI Security Standard)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 200, // max 200 requêtes par IP
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { ok: false, error: "Trop de requêtes. Veuillez réessayer plus tard." },
});
app.use(globalLimiter);

// Limiteur Strict pour les Formulaires de Contact
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 heure
  limit: 10, // max 10 messages par heure par IP
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { ok: false, error: "Limite de soumission de formulaire atteinte. Veuillez réessayer plus tard." },
});

app.use(express.json({ limit: "32kb" }));
app.use(morgan("tiny"));

app.get("/api/v1/health", (_req, res) => {
  res.json({ ok: true, db: isDbReady(), institution: INSTITUTION.shortName, mode: env.NODE_ENV });
});

app.get("/api/v1/institution", (_req, res) => {
  res.json({
    ...INSTITUTION,
    missions: MISSIONS_FR,
    kpis: KPIS,
    axes: AXES,
    totalBudgetUsd: TOTAL_BUDGET_USD,
    equipment: EQUIPMENT,
    sites: SITE_CATEGORIES,
    financeYears: FINANCE_YEARS,
    posts: ORG_POSTS,
    sections: ORG_SECTIONS,
  });
});

app.get("/api/v1/services", async (_req, res) => {
  const pool = await getPool();
  if (!pool) {
    res.json(SERVICES);
    return;
  }
  const [rows] = await pool.query(
    "SELECT slug, category, title_i18n, summary_i18n, body_i18n, icon, partner_name, partner_url, status, sort_order, is_featured FROM services ORDER BY sort_order ASC",
  );
  const list = (rows as Record<string, unknown>[]).map((row) => ({
    slug: row.slug,
    category: row.category,
    title: parseJson(row.title_i18n, { fr: "" }),
    summary: parseJson(row.summary_i18n, { fr: "" }),
    body: parseJson(row.body_i18n, { fr: "" }),
    icon: row.icon,
    partnerName: row.partner_name,
    partnerUrl: row.partner_url,
    status: row.status,
    sortOrder: row.sort_order,
    featured: Boolean(row.is_featured),
  }));
  res.json(list);
});

app.get("/api/v1/news", async (_req, res) => {
  const pool = await getPool();
  if (!pool) {
    res.json(NEWS);
    return;
  }
  const [rows] = await pool.query(
    "SELECT slug, type, title_i18n, excerpt_i18n, body_i18n, published_at, is_urgent FROM news ORDER BY published_at DESC",
  );
  const list = (rows as Record<string, unknown>[]).map((row) => ({
    slug: row.slug,
    type: row.type,
    title: parseJson(row.title_i18n, { fr: "" }),
    excerpt: parseJson(row.excerpt_i18n, { fr: "" }),
    body: parseJson(row.body_i18n, { fr: "" }),
    publishedAt: row.published_at,
    urgent: Boolean(row.is_urgent),
  }));
  res.json(list);
});

app.get("/api/v1/documents", async (_req, res) => {
  const pool = await getPool();
  if (!pool) {
    res.json(DOCUMENTS);
    return;
  }
  const [rows] = await pool.query(
    "SELECT slug, title_i18n, category, file_url, published_at FROM documents ORDER BY published_at DESC",
  );
  const list = (rows as Record<string, unknown>[]).map((row) => ({
    slug: row.slug,
    title: parseJson(row.title_i18n, { fr: "" }),
    category: row.category,
    fileUrl: row.file_url,
    publishedAt: row.published_at,
  }));
  res.json(list);
});

app.get("/api/v1/partners", async (_req, res) => {
  const pool = await getPool();
  if (!pool) {
    res.json(PARTNERS);
    return;
  }
  const [rows] = await pool.query(
    "SELECT slug, name, role_i18n, url, sort_order FROM partners ORDER BY sort_order ASC",
  );
  const list = (rows as Record<string, unknown>[]).map((row) => ({
    slug: row.slug,
    name: row.name,
    role: parseJson(row.role_i18n, { fr: "" }),
    url: row.url,
    sortOrder: row.sort_order,
  }));
  res.json(list);
});

app.get("/api/v1/tenders", async (_req, res) => {
  const pool = await getPool();
  if (!pool) {
    res.json(TENDERS);
    return;
  }
  const [rows] = await pool.query(
    "SELECT slug, title_i18n, status, deadline, excerpt_i18n FROM tenders",
  );
  const list = (rows as Record<string, unknown>[]).map((row) => ({
    slug: row.slug,
    title: parseJson(row.title_i18n, { fr: "" }),
    status: row.status,
    deadline: row.deadline,
    excerpt: parseJson(row.excerpt_i18n, { fr: "" }),
  }));
  res.json(list);
});

app.get("/api/v1/search/index", (_req, res) => {
  res.json({
    pages: SEARCH_PAGES,
    services: SERVICES,
    news: NEWS,
    documents: DOCUMENTS,
    axes: AXES,
  });
});

app.post("/api/v1/contact", contactLimiter, async (req, res) => {
  try {
    const payload = await contactSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    const pool = await getPool();
    if (pool) {
      await pool.query(
        "INSERT INTO contact_messages (name, email, topic, message) VALUES (?, ?, ?, ?)",
        [payload.name, payload.email, payload.topic, payload.message],
      );
    }
    res.status(201).json({ ok: true });
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      res.status(400).json({ ok: false, errors: error.errors });
      return;
    }
    res.status(500).json({ ok: false });
  }
});

const port = env.PORT;

app.listen(port, () => {
  console.log(`[MOKILI API] Serveur UGP-MOD actif sur http://localhost:${port}`);
  void getPool().then((pool) => {
    console.log(pool ? "[MOKILI DB] MySQL connecté avec succès" : "[MOKILI DB] MySQL indisponible — données seed actives");
  });
});

