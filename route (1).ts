import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { verifyRequest } from "@/lib/firebase-admin";

export async function GET(request: Request) {
  try {
    const decoded = await verifyRequest(request);
    const db = sql();
    const rows = await db`
      INSERT INTO learnx_users (firebase_uid, email, display_name, photo_url)
      VALUES (${decoded.uid}, ${decoded.email || null}, ${decoded.name || "Learner"}, ${decoded.picture || null})
      ON CONFLICT (firebase_uid) DO UPDATE SET
        email = EXCLUDED.email,
        display_name = COALESCE(EXCLUDED.display_name, learnx_users.display_name),
        photo_url = COALESCE(EXCLUDED.photo_url, learnx_users.photo_url),
        updated_at = NOW()
      RETURNING firebase_uid, email, display_name, photo_url, xp, level, streak_days, completed_lessons
    `;
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to load profile." }, { status: 401 });
  }
}