import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "codex-workshop-starter",
    databaseConfigured: Boolean(process.env.DATABASE_URL),
  });
}
