-- Fix database schema by converting id columns to UUID
-- Run this script if you're okay with dropping existing tables
-- WARNING: This will delete all existing data!

-- Drop tables in correct order (respecting foreign keys)
DROP TABLE IF EXISTS comments CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Now the schema will be created fresh with correct UUID types
-- Run: npm run db:push after this
