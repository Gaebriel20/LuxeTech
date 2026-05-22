-- Fix RLS Policies to allow Admins to read data

-- Orders Admin Read Policy
DROP POLICY IF EXISTS "Admins can read all orders" ON orders;
CREATE POLICY "Admins can read all orders" ON orders 
    FOR SELECT USING (
        (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    );

-- Addresses Admin Read Policy
DROP POLICY IF EXISTS "Admins can read all addresses" ON addresses;
CREATE POLICY "Admins can read all addresses" ON addresses 
    FOR SELECT USING (
        (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    );

-- Profiles Admin Read Policy
DROP POLICY IF EXISTS "Admins can read all profiles" ON profiles;
CREATE POLICY "Admins can read all profiles" ON profiles 
    FOR SELECT USING (
        (SELECT role FROM profiles WHERE id = auth.uid()) = 'admin'
    );

-- Also add a foreign key constraint to Orders so Supabase can join it to Profiles easily if it wasn't already.
-- Since orders.user_id already references auth.users(id), we can add another constraint for PostgREST
ALTER TABLE orders DROP CONSTRAINT IF EXISTS orders_user_id_profiles_fkey;
ALTER TABLE orders ADD CONSTRAINT orders_user_id_profiles_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;

-- Same for addresses
ALTER TABLE addresses DROP CONSTRAINT IF EXISTS addresses_user_id_profiles_fkey;
ALTER TABLE addresses ADD CONSTRAINT addresses_user_id_profiles_fkey FOREIGN KEY (user_id) REFERENCES profiles(id) ON DELETE CASCADE;
