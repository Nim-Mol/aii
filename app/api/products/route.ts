import { NextResponse } from "next/server";
import { listProducts } from "@/lib/products";
import type { Mood } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const mood = (url.searchParams.get("mood") as Mood) || undefined;
  const category = url.searchParams.get("category") || undefined;
  return NextResponse.json(await listProducts({ mood, category }));
}
