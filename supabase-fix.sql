-- Run this in Supabase → SQL Editor → New Query → Run
-- This fixes all RLS issues for the Mazambara PhD Dashboard

-- 1. Allow anon users to INSERT into responses (data collection)
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_anon_insert" ON responses;
CREATE POLICY "allow_anon_insert" ON responses
  FOR INSERT TO anon WITH CHECK (true);

DROP POLICY IF EXISTS "allow_anon_select" ON responses;
CREATE POLICY "allow_anon_select" ON responses
  FOR SELECT TO anon USING (true);

-- 2. Create enumerators table if it doesn't exist
CREATE TABLE IF NOT EXISTS enumerators (
  id bigserial PRIMARY KEY,
  name text NOT NULL,
  email text,
  ward text,
  enumerator_code text UNIQUE,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- 3. Allow anon to read and insert enumerators
ALTER TABLE enumerators ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_anon_select_enum" ON enumerators;
CREATE POLICY "allow_anon_select_enum" ON enumerators
  FOR SELECT TO anon USING (true);

DROP POLICY IF EXISTS "allow_anon_insert_enum" ON enumerators;
CREATE POLICY "allow_anon_insert_enum" ON enumerators
  FOR INSERT TO anon WITH CHECK (true);

-- Done! Your dashboard should now work fully.
