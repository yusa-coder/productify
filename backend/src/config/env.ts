import dotenv from "dotenv";

dotenv.config({ quiet: true });

const requiredEnvVars = {
  PORT: process.env.PORT || "3000",
  DB_URL: process.env.DB_URL,
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
  CLERK_PUBLISHABLE_KEY: process.env.CLERK_PUBLISHABLE_KEY,
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
};

// Validate required environment variables
const missingVars = Object.entries(requiredEnvVars)
  .filter(([key, value]) => !value && key !== "PORT" && key !== "FRONTEND_URL")
  .map(([key]) => key);

if (missingVars.length > 0) {
  console.error("❌ Missing required environment variables:", missingVars.join(", "));
  console.error("Please check your .env file in the backend directory.");
  process.exit(1);
}

export const env = {
  PORT: requiredEnvVars.PORT,
  DB_URL: requiredEnvVars.DB_URL!,
  NODE_ENV: process.env.NODE_ENV || "development",
  FRONTEND_URL: requiredEnvVars.FRONTEND_URL,
  CLERK_PUBLISHABLE_KEY: requiredEnvVars.CLERK_PUBLISHABLE_KEY!,
  CLERK_SECRET_KEY: requiredEnvVars.CLERK_SECRET_KEY!,
};

