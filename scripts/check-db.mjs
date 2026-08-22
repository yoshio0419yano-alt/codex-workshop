import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set. Use .env.local for Next.js or export it in this shell.");
  process.exit(1);
}

try {
  const sql = neon(databaseUrl);
  const rows = await sql`SELECT NOW() AS now`;
  console.log("Neon connection OK:", rows[0]);
} catch (error) {
  console.error("Neon connection failed:", error instanceof Error ? error.message : error);
  process.exit(1);
}
