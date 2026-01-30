import { Pool } from "pg";
import { env } from "../src/config/env";

async function resetDatabase() {
  const pool = new Pool({ connectionString: env.DB_URL! });

  try {
    console.log("🔄 Resetting database schema...");
    
    // Drop tables in correct order (respecting foreign keys)
    await pool.query("DROP TABLE IF EXISTS comments CASCADE");
    await pool.query("DROP TABLE IF EXISTS products CASCADE");
    await pool.query("DROP TABLE IF EXISTS users CASCADE");
    
    console.log("✅ Tables dropped successfully");
    console.log("📝 Now run: npm run db:push");
    
  } catch (error) {
    console.error("❌ Error resetting database:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

resetDatabase();
