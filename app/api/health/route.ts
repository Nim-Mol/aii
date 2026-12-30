import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const pool = getPool();
  let db: "up" | "down" | "not-configured" = "not-configured";
  if (pool) {
    try {
      await pool.query("SELECT 1");
      db = "up";
    } catch {
      db = "down";
    }
  }
  return NextResponse.json({ status: "ok", db }, { status: db === "down" ? 503 : 200 });
}
