-- SentinelAI (Phase 1) - Database schema (PostgreSQL)
-- Note: This is an initial baseline matching the Phase 1 logical design.

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  password_hash TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS alerts (
  id BIGSERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ NOT NULL,
  source_ip INET,
  destination_ip INET,
  severity TEXT NOT NULL,
  status TEXT NOT NULL,
  description TEXT
);

CREATE TABLE IF NOT EXISTS incidents (
  id BIGSERIAL PRIMARY KEY,
  alert_id BIGINT NOT NULL REFERENCES alerts(id) ON DELETE RESTRICT,
  summary TEXT,
  severity TEXT NOT NULL,
  recommendation TEXT
);

CREATE TABLE IF NOT EXISTS threat_intel (
  id BIGSERIAL PRIMARY KEY,
  ioc_type TEXT NOT NULL,
  ioc_value TEXT NOT NULL,
  reputation_score INTEGER,
  source TEXT NOT NULL
);

-- Helpful indexes for common queries
CREATE INDEX IF NOT EXISTS idx_alerts_timestamp ON alerts(timestamp);
CREATE INDEX IF NOT EXISTS idx_alerts_severity ON alerts(severity);
CREATE INDEX IF NOT EXISTS idx_alerts_status ON alerts(status);
CREATE INDEX IF NOT EXISTS idx_threat_intel_ioc ON threat_intel(ioc_type, ioc_value);
