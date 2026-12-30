import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";

export const dynamic = "force-dynamic";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const e = {
    name: str(data.name, 200),
    organisation: str(data.organisation, 200),
    contact: str(data.contact, 200),
    contact_pref: str(data.contact_pref, 40) || "email",
    package_slug: str(data.package_slug, 80) || null,
    access_needs: str(data.access_needs, 2000),
    message: str(data.message, 5000),
  };
  const errors: Record<string, string> = {};
  if (!e.name) errors.name = "Please tell us your name.";
  if (!e.contact) errors.contact = "Please give us a way to reach you.";
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const pool = getPool();
  if (!pool) {
    console.info("[enquiries] no database configured; enquiry not stored:", e.name);
    return NextResponse.json({ ok: true, stored: false });
  }
  await pool.query(
    `INSERT INTO enquiries (name, organisation, contact, contact_pref, package_slug, access_needs, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7)`,
    [e.name, e.organisation, e.contact, e.contact_pref, e.package_slug, e.access_needs, e.message],
  );
  return NextResponse.json({ ok: true, stored: true });
}
