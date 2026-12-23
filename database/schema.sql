-- LearnX tables. Safe to run in the existing Lynxo Neon database.
-- All names are prefixed learnx_ to keep LearnX isolated from Lynxo's tables.
CREATE TABLE IF NOT EXISTS learnx_users (
  firebase_uid TEXT PRIMARY KEY,
  email TEXT,
  display_name TEXT NOT NULL DEFAULT 'Learner',
  photo_url TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  streak_days INTEGER NOT NULL DEFAULT 0,
  completed_lessons INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS learnx_progress (
  id BIGSERIAL PRIMARY KEY,
  firebase_uid TEXT NOT NULL REFERENCES learnx_users(firebase_uid) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  course_id TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(firebase_uid, lesson_id)
);
CREATE TABLE IF NOT EXISTS learnx_missions (
  id BIGSERIAL PRIMARY KEY,
  firebase_uid TEXT NOT NULL REFERENCES learnx_users(firebase_uid) ON DELETE CASCADE,
  mission_id TEXT NOT NULL,
  completed_on DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(firebase_uid, mission_id, completed_on)
);
CREATE TABLE IF NOT EXISTS learnx_xp_log (
  id BIGSERIAL PRIMARY KEY,
  firebase_uid TEXT NOT NULL REFERENCES learnx_users(firebase_uid) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS learnx_progress_user_idx ON learnx_progress(firebase_uid);
CREATE INDEX IF NOT EXISTS learnx_missions_user_day_idx ON learnx_missions(firebase_uid, completed_on);
CREATE INDEX IF NOT EXISTS learnx_xp_log_user_idx ON learnx_xp_log(firebase_uid, created_at DESC);