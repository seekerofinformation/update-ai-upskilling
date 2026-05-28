CREATE TABLE IF NOT EXISTS incidents (
  ticket_id TEXT PRIMARY KEY,
  created_date DATE NOT NULL,
  category TEXT NOT NULL,
  priority TEXT NOT NULL,
  assigned_team TEXT NOT NULL,
  resolution_time_hours INTEGER NOT NULL,
  status TEXT NOT NULL,
  root_cause TEXT NOT NULL
);

-- Example analytical query for PoC demo:
-- SELECT priority, COUNT(*) AS total
-- FROM incidents
-- WHERE created_date >= DATE('now', '-30 days')
-- GROUP BY priority
-- ORDER BY total DESC;
