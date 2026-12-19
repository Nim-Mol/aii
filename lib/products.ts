import "server-only";
import seed from "@/db/seed/products.json";
import { getPool } from "./db";
import type { Mood, Product } from "./types";

const COLUMNS = `slug, name, discreet_name, tagline, description, category, moods, price_cents,
  palette, shape, materials, features, stock, featured, rating::float AS rating`;

const fallback = seed as Product[];

/** Reads from Postgres; falls back to the bundled seed when no DB is configured
 *  (design work, `npm run dev` without Docker, and the build step). */
async function query(sql: string, params: unknown[] = []): Promise<Product[] | null> {
  const pool = getPool();
  if (!pool) return null;
  try {
    const { rows } = await pool.query(sql, params);
    return rows as Product[];
  } catch (err) {
    console.error("[products] database query failed, using seed data:", (err as Error).message);
    return null;
  }
}

export async function listProducts(opts: { mood?: Mood; category?: string } = {}): Promise<Product[]> {
  const where: string[] = [];
  const params: unknown[] = [];
  if (opts.mood) {
    params.push(opts.mood);
    where.push("$" + params.length + " = ANY(moods)");
  }
  if (opts.category) {
    params.push(opts.category);
    where.push("category = $" + params.length);
  }
  const clause = where.length ? "WHERE " + where.join(" AND ") : "";
  const rows = await query(`SELECT ${COLUMNS} FROM products ${clause} ORDER BY featured DESC, id`, params);
  if (rows) return rows;
  return fallback.filter(
    (p) => (!opts.mood || p.moods.includes(opts.mood)) && (!opts.category || p.category === opts.category),
  );
}

export async function getProduct(slug: string): Promise<Product | null> {
  const rows = await query(`SELECT ${COLUMNS} FROM products WHERE slug = $1`, [slug]);
  if (rows) return rows[0] ?? null;
  return fallback.find((p) => p.slug === slug) ?? null;
}

export async function featuredProducts(): Promise<Product[]> {
  return (await listProducts()).filter((p) => p.featured).slice(0, 6);
}
