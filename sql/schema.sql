-- Schéma INVITYOU — à exécuter une fois sur ta base Postgres (Vercel Storage > Postgres > Query)
CREATE TABLE IF NOT EXISTS invites (
  id TEXT PRIMARY KEY,
  owner_token TEXT NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  hosts TEXT,
  event_date DATE,
  event_time TEXT,
  location TEXT,
  message TEXT,
  dress_code TEXT,
  rsvp_deadline DATE,
  theme_key TEXT,
  map_link TEXT,
  gift_link TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rsvps (
  id SERIAL PRIMARY KEY,
  invite_id TEXT NOT NULL REFERENCES invites(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  response TEXT NOT NULL,
  guests INTEGER DEFAULT 1,
  message TEXT,
  responded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_invites_owner ON invites(owner_token);
CREATE INDEX IF NOT EXISTS idx_rsvps_invite ON rsvps(invite_id);
