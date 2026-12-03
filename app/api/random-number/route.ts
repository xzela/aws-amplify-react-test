import { connection } from "next/server";

// GET /api/random-number -> { "value": 0-100 }
export async function GET() {
  // With cacheComponents on, Next prerenders GET handlers at build time.
  // connection() opts this handler into per-request execution so each
  // call gets a fresh number instead of one frozen at build time.
  await connection();

  const value = Math.floor(Math.random() * 101);
  return Response.json({ value });
}
