import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { verifyRequest } from "@/lib/firebase-admin";
import { allLessons } from "@/lib/courses";

export async function GET(request: Request) {
  try {
    const user = await verifyRequest(request);
    const db = sql();
    const rows = await db`SELECT lesson_id, completed_at FROM learnx_progress WHERE firebase_uid = ${user.uid}`;
    const missionRows = await db`SELECT mission_id, completed_on FROM learnx_missions WHERE firebase_uid = ${user.uid} AND completed_on = CURRENT_DATE`;
    return NextResponse.json({ completed: rows.map(r => r.lesson_id), missions: missionRows.map(r => r.mission_id) });
  } catch {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await verifyRequest(request);
    const body = await request.json();
    const db = sql();
    if (body.type === "lesson") {
      const lesson = allLessons.find(item => item.id === body.id);
      if (!lesson) return NextResponse.json({ error: "Unknown lesson." }, { status: 400 });
      const inserted = await db`
        INSERT INTO learnx_progress (firebase_uid, lesson_id, course_id)
        VALUES (${user.uid}, ${lesson.id}, ${lesson.courseId})
        ON CONFLICT (firebase_uid, lesson_id) DO NOTHING
        RETURNING lesson_id
      `;
      if (inserted.length) {
        await db`
          UPDATE learnx_users SET xp = xp + ${lesson.xp},
            completed_lessons = completed_lessons + 1,
            level = GREATEST(1, FLOOR((xp + ${lesson.xp}) / 250.0)::int + 1),
            updated_at = NOW()
          WHERE firebase_uid = ${user.uid}
        `;
        await db`INSERT INTO learnx_xp_log (firebase_uid, amount, reason) VALUES (${user.uid}, ${lesson.xp}, ${"Completed " + lesson.title})`;
      }
      return NextResponse.json({ success: true, newlyCompleted: inserted.length > 0, xp: inserted.length ? lesson.xp : 0 });
    }
    if (body.type === "mission") {
      const mission = ["daily-lesson", "daily-play", "daily-quiz"].find(id => id === body.id);
      if (!mission) return NextResponse.json({ error: "Unknown mission." }, { status: 400 });
      const xp = mission === "daily-lesson" ? 50 : mission === "daily-play" ? 30 : 20;
      const inserted = await db`
        INSERT INTO learnx_missions (firebase_uid, mission_id, completed_on)
        VALUES (${user.uid}, ${mission}, CURRENT_DATE)
        ON CONFLICT (firebase_uid, mission_id, completed_on) DO NOTHING
        RETURNING mission_id
      `;
      if (inserted.length) {
        await db`UPDATE learnx_users SET xp = xp + ${xp}, updated_at = NOW() WHERE firebase_uid = ${user.uid}`;
        await db`INSERT INTO learnx_xp_log (firebase_uid, amount, reason) VALUES (${user.uid}, ${xp}, ${"Completed mission: " + mission})`;
      }
      return NextResponse.json({ success: true, newlyCompleted: inserted.length > 0, xp: inserted.length ? xp : 0 });
    }
    return NextResponse.json({ error: "Unsupported progress type." }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to save progress." }, { status: 400 });
  }
}