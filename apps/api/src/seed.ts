import "dotenv/config";
import {
  DOCUMENTS,
  NEWS,
  PARTNERS,
  SERVICES,
  TENDERS,
} from "@ugpmod/shared";
import { getPool } from "./db.js";

async function seed() {
  const pool = await getPool();
  if (!pool) {
    console.error("MySQL indisponible. Lancez `docker compose up -d` puis réessayez.");
    process.exit(1);
  }

  await pool.query("DELETE FROM tenders");
  await pool.query("DELETE FROM partners");
  await pool.query("DELETE FROM documents");
  await pool.query("DELETE FROM news");
  await pool.query("DELETE FROM services");

  for (const item of SERVICES) {
    await pool.query(
      `INSERT INTO services (slug, category, title_i18n, summary_i18n, body_i18n, icon, partner_name, partner_url, status, sort_order, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.slug,
        item.category,
        JSON.stringify(item.title),
        JSON.stringify(item.summary),
        JSON.stringify(item.body),
        item.icon,
        item.partnerName,
        item.partnerUrl,
        item.status,
        item.sortOrder,
        item.featured ? 1 : 0,
      ],
    );
  }

  for (const item of NEWS) {
    await pool.query(
      `INSERT INTO news (slug, type, title_i18n, excerpt_i18n, body_i18n, published_at, is_urgent)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        item.slug,
        item.type,
        JSON.stringify(item.title),
        JSON.stringify(item.excerpt),
        JSON.stringify(item.body),
        item.publishedAt,
        item.urgent ? 1 : 0,
      ],
    );
  }

  for (const item of DOCUMENTS) {
    await pool.query(
      `INSERT INTO documents (slug, title_i18n, category, file_url, published_at)
       VALUES (?, ?, ?, ?, ?)`,
      [item.slug, JSON.stringify(item.title), item.category, item.fileUrl, item.publishedAt],
    );
  }

  for (const item of PARTNERS) {
    await pool.query(
      `INSERT INTO partners (slug, name, role_i18n, url, sort_order)
       VALUES (?, ?, ?, ?, ?)`,
      [item.slug, item.name, JSON.stringify(item.role), item.url, item.sortOrder],
    );
  }

  for (const item of TENDERS) {
    await pool.query(
      `INSERT INTO tenders (slug, title_i18n, status, deadline, excerpt_i18n)
       VALUES (?, ?, ?, ?, ?)`,
      [item.slug, JSON.stringify(item.title), item.status, item.deadline, JSON.stringify(item.excerpt)],
    );
  }

  console.log("Seed UGP-MOD terminé.");
  process.exit(0);
}

void seed();
