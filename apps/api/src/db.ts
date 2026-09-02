import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql, { type Pool } from "mysql2/promise";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function getDatabaseUrl(): string {
  return process.env.DATABASE_URL ?? "mysql://ugpmod:ugpmod@127.0.0.1:3306/ugpmod";
}

export function createPool(): Pool {
  return mysql.createPool({
    uri: getDatabaseUrl(),
    waitForConnections: true,
    connectionLimit: 8,
    namedPlaceholders: true,
  });
}

let pool: Pool | null = null;
let dbReady = false;

export function isDbReady(): boolean {
  return dbReady;
}

export async function getPool(): Promise<Pool | null> {
  if (pool && dbReady) return pool;
  try {
    pool = createPool();
    await pool.query("SELECT 1");
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    for (const statement of schema.split(";").map((s) => s.trim()).filter(Boolean)) {
      await pool.query(statement);
    }
    dbReady = true;
    return pool;
  } catch {
    dbReady = false;
    pool = null;
    return null;
  }
}
