import { Pool } from "pg";
import { env } from "../src/config/env";

async function checkDatabase() {
  const pool = new Pool({ connectionString: env.DB_URL! });

  try {
    console.log("🔍 Checking database tables...");
    
    // Check if tables exist
    const result = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name IN ('users', 'products', 'comments')
      ORDER BY table_name;
    `);

    const tables = result.rows.map(row => row.table_name);
    
    console.log("\n📊 Found tables:", tables.length > 0 ? tables.join(", ") : "None");
    
    if (tables.length === 0) {
      console.log("\n❌ No tables found!");
      console.log("📝 Run this command to create tables:");
      console.log("   npm run db:push");
    } else if (tables.length < 3) {
      console.log("\n⚠️  Some tables are missing!");
      const expected = ["users", "products", "comments"];
      const missing = expected.filter(t => !tables.includes(t));
      console.log("Missing:", missing.join(", "));
      console.log("📝 Run: npm run db:push");
    } else {
      console.log("\n✅ All tables exist!");
      
      // Check table structures
      for (const table of tables) {
        const columns = await pool.query(`
          SELECT column_name, data_type 
          FROM information_schema.columns 
          WHERE table_name = $1
          ORDER BY ordinal_position;
        `, [table]);
        
        console.log(`\n📋 ${table} columns:`);
        columns.rows.forEach(col => {
          console.log(`   - ${col.column_name}: ${col.data_type}`);
        });
      }
    }

  } catch (error) {
    console.error("❌ Error checking database:", error);
    if (error instanceof Error) {
      console.error("Message:", error.message);
    }
  } finally {
    await pool.end();
  }
}

checkDatabase();
