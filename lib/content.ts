import "server-only";
import seedPackages from "@/db/seed/packages.json";
import seedArticles from "@/db/seed/articles.json";
import { getPool } from "./db";
import type { Article, Package } from "./types";

/** Reads from Postgres; falls back to the bundled seed JSON when no DB is configured
 *  (design work, `npm run dev` without Docker, and the build step). */
async function query<T>(sql: string, params: unknown[] = []): Promise<T[] | null> {
  const pool = getPool();
  if (!pool) return null;
  try {
    const { rows } = await pool.query(sql, params);
    return rows as T[];
  } catch (err) {
    console.error("[content] database query failed, using seed data:", (err as Error).message);
    return null;
  }
}

const PKG_COLS = "slug, name, audience, summary, description, price_cents, price_note, sessions, duration, formats, includes, outcomes, featured";
const ART_COLS = "slug, title, summary, topic, read_minutes, to_char(published_at, 'YYYY-MM-DD') AS published_at, body";

export async function listPackages(): Promise<Package[]> {
  return (await query<Package>(`SELECT ${PKG_COLS} FROM packages ORDER BY featured DESC, id`)) ?? (seedPackages as Package[]);
}

export async function getPackage(slug: string): Promise<Package | null> {
  const rows = await query<Package>(`SELECT ${PKG_COLS} FROM packages WHERE slug = $1`, [slug]);
  if (rows) return rows[0] ?? null;
  return (seedPackages as Package[]).find((p) => p.slug === slug) ?? null;
}

export async function listArticles(topic?: string): Promise<Article[]> {
  const rows = topic
    ? await query<Article>(`SELECT ${ART_COLS} FROM articles WHERE topic = $1 ORDER BY published_at DESC`, [topic])
    : await query<Article>(`SELECT ${ART_COLS} FROM articles ORDER BY published_at DESC`);
  if (rows) return rows;
  return (seedArticles as Article[])
    .filter((a) => !topic || a.topic === topic)
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const rows = await query<Article>(`SELECT ${ART_COLS} FROM articles WHERE slug = $1`, [slug]);
  if (rows) return rows[0] ?? null;
  return (seedArticles as Article[]).find((a) => a.slug === slug) ?? null;
}
