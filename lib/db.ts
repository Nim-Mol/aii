import { Pool } from "pg";

// One pool per server process. DATABASE_URL points at the separate "db" container.
const globalForPool = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  if (!globalForPool.pgPool) {
    globalForPool.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      connectionTimeoutMillis: 3000,
    });
  }
  return globalForPool.pgPool;
}
