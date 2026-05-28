import { Pool } from "pg";

type SqlMetric =
  | { kind: "p1_count"; value: number }
  | { kind: "avg_resolution_hours"; value: number };

let cachedPool: Pool | null = null;

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }
  if (!cachedPool) {
    cachedPool = new Pool({
      connectionString,
      ssl: { rejectUnauthorized: false }
    });
  }
  return cachedPool;
}

export async function readIncidentMetric(metric: SqlMetric["kind"]): Promise<SqlMetric | null> {
  const pool = getPool();
  if (!pool) {
    return null;
  }

  try {
    if (metric === "p1_count") {
      const result = await pool.query<{ total: string }>(
        "SELECT COUNT(*)::text AS total FROM incidents WHERE priority = 'P1';"
      );
      const value = Number(result.rows[0]?.total ?? "0");
      return { kind: "p1_count", value };
    }

    const result = await pool.query<{ avg_hours: string }>(
      "SELECT COALESCE(AVG(resolution_time_hours), 0)::text AS avg_hours FROM incidents;"
    );
    const value = Number(result.rows[0]?.avg_hours ?? "0");
    return { kind: "avg_resolution_hours", value };
  } catch {
    // If schema is not initialized or DB is temporarily unavailable, fallback to local sample dataset.
    return null;
  }
}
