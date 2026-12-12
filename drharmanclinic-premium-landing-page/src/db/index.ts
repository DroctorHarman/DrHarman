import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

/**
 * Lazy DB singleton.
 *
 * Previously this module threw at import time when DATABASE_URL was missing,
 * which crashed `next build` and made /api/health unable to report failure.
 * Now importing this module is always safe; the error surfaces only when a
 * route actually queries, where it can be caught and returned as JSON 500.
 */
const globalForDb = globalThis as typeof globalThis & {
  __drHarmanPool?: Pool;
  __drHarmanDb?: NodePgDatabase;
};

function createPool(): Pool {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required");
  }
  return new Pool({
    connectionString: databaseUrl,
    // Serverless-friendly limits: never open unbounded connections per instance.
    max: Number(process.env.PG_POOL_MAX ?? 5),
    idleTimeoutMillis: 20_000,
    connectionTimeoutMillis: 5_000,
    // Neon / Supabase / Vercel Postgres require SSL; local Postgres does not.
    // DATABASE_URL with ?sslmode=require is honoured by pg automatically.
    statement_timeout: 10_000,
  });
}

export function getDb(): NodePgDatabase {
  if (!globalForDb.__drHarmanDb) {
    globalForDb.__drHarmanPool ??= createPool();
    globalForDb.__drHarmanDb = drizzle(globalForDb.__drHarmanPool);
  }
  return globalForDb.__drHarmanDb;
}

/** Back-compat lazy proxy: `db.select()` works, but no pool is created until first use. */
export const db = new Proxy({} as NodePgDatabase, {
  get(_target, prop, receiver) {
    const real = getDb();
    const value = Reflect.get(real as object, prop, receiver);
    return typeof value === "function" ? value.bind(real) : value;
  },
});

export function getPool(): Pool {
  globalForDb.__drHarmanPool ??= createPool();
  return globalForDb.__drHarmanPool;
}
