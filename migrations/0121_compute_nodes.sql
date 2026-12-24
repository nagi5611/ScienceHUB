-- Self-hosted compute agents (Docker) — pairing, tokens, capabilities

CREATE TABLE IF NOT EXISTS compute_nodes (
  id TEXT PRIMARY KEY NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending_pairing',
  pairing_code_hash TEXT,
  pairing_expires_at INTEGER,
  token_hash TEXT,
  token_prefix TEXT,
  capabilities TEXT NOT NULL DEFAULT '["image_convert"]',
  cpu_cores INTEGER NOT NULL DEFAULT 1,
  agent_version TEXT,
  hostname TEXT,
  last_seen_at INTEGER,
  approved_at INTEGER,
  approved_by_user_id TEXT REFERENCES users (id),
  created_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_compute_nodes_status ON compute_nodes (status);
CREATE INDEX IF NOT EXISTS idx_compute_nodes_token_hash ON compute_nodes (token_hash);
CREATE INDEX IF NOT EXISTS idx_compute_nodes_pairing_hash ON compute_nodes (pairing_code_hash);