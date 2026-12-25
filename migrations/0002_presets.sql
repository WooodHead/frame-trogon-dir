CREATE TABLE IF NOT EXISTS ft_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  creators INTEGER NOT NULL,
  channels INTEGER NOT NULL,
  hours_mo INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ft_presets_owner_time ON ft_presets(owner_user_id, created_at DESC);
