-- Private evidence files (attendance sheets, assessment forms, certificate photos)
-- for DCS registry records. Each entry is an admin-only /api/files/<id> link.
ALTER TABLE dcs_registry_records
  ADD COLUMN IF NOT EXISTS evidence_files jsonb NOT NULL DEFAULT '[]'::jsonb;
