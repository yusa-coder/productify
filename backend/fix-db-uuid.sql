-- Alternative: Convert existing id columns to UUID without dropping data
-- Only use this if you have existing data you want to keep

-- For users table
ALTER TABLE users ALTER COLUMN id TYPE uuid USING id::uuid;

-- For products table  
ALTER TABLE products ALTER COLUMN id TYPE uuid USING id::uuid;
ALTER TABLE products ALTER COLUMN user_id TYPE uuid USING user_id::uuid;

-- For comments table
ALTER TABLE comments ALTER COLUMN id TYPE uuid USING id::uuid;
ALTER TABLE comments ALTER COLUMN user_id TYPE uuid USING user_id::uuid;
ALTER TABLE comments ALTER COLUMN product_id TYPE uuid USING product_id::uuid;
