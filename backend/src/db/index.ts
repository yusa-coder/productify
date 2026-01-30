import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import { env } from "../config/env";

if (!env.DB_URL) {
  throw new Error("DB_URL is not set in environment variables");
}

const pool = new Pool({ connectionString: env.DB_URL, });

pool.on("connect", () => {
  console.log("✅ Database connected successfully");
});


pool.on("error", (err) => {
  console.error("❌ Database connection error:", err);
});

export const db = drizzle(pool, { schema });
