-- Hamza Electronics — Complete Database Setup
-- Run this in Supabase SQL Editor (https://supabase.com/dashboard)

-- ============================================================
-- TABLES
-- ============================================================

CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images TEXT[],
  is_available BOOLEAN DEFAULT true,
  specifications JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT DEFAULT 'Zap',
  whatsapp_message TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- STORAGE BUCKET
-- ============================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('shop-assets', 'shop-assets', true)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Helper: admin email check (both admin accounts)
CREATE OR REPLACE FUNCTION public.is_shop_admin()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(
    lower(auth.jwt() ->> 'email') IN (
      'admin@hamzaelectronics.com',
      'hamzaelectronics.madurai@gmail.com'
    ),
    false
  );
$$ LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public;

-- Drop existing policies if re-running
DROP POLICY IF EXISTS "Public read categories" ON categories;
DROP POLICY IF EXISTS "Admin manage categories" ON categories;
DROP POLICY IF EXISTS "Public read products" ON products;
DROP POLICY IF EXISTS "Admin manage products" ON products;
DROP POLICY IF EXISTS "Public insert enquiries" ON enquiries;
DROP POLICY IF EXISTS "Admin manage enquiries" ON enquiries;
DROP POLICY IF EXISTS "Public read settings" ON settings;
DROP POLICY IF EXISTS "Admin manage settings" ON settings;
DROP POLICY IF EXISTS "Public read shop assets" ON storage.objects;
DROP POLICY IF EXISTS "Admin upload shop assets" ON storage.objects;
DROP POLICY IF EXISTS "Admin update shop assets" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete shop assets" ON storage.objects;
DROP POLICY IF EXISTS "Public read services" ON services;
DROP POLICY IF EXISTS "Admin manage services" ON services;

-- Categories: public read, admin write
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Admin manage categories" ON categories FOR ALL
  USING (public.is_shop_admin()) WITH CHECK (public.is_shop_admin());

-- Products: public read, admin write
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
CREATE POLICY "Admin manage products" ON products FOR ALL
  USING (public.is_shop_admin()) WITH CHECK (public.is_shop_admin());

-- Enquiries: public insert, admin read/update/delete
CREATE POLICY "Public insert enquiries" ON enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin manage enquiries" ON enquiries FOR ALL
  USING (public.is_shop_admin()) WITH CHECK (public.is_shop_admin());

-- Settings: public read, admin write
CREATE POLICY "Public read settings" ON settings FOR SELECT USING (true);
CREATE POLICY "Admin manage settings" ON settings FOR ALL
  USING (public.is_shop_admin()) WITH CHECK (public.is_shop_admin());

-- Services: public read active, admin full access
CREATE POLICY "Public read services" ON services FOR SELECT USING (is_active = true OR public.is_shop_admin());
CREATE POLICY "Admin manage services" ON services FOR ALL
  USING (public.is_shop_admin()) WITH CHECK (public.is_shop_admin());

-- Storage policies
CREATE POLICY "Public read shop assets" ON storage.objects
  FOR SELECT USING (bucket_id = 'shop-assets');

CREATE POLICY "Admin upload shop assets" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'shop-assets');

CREATE POLICY "Admin update shop assets" ON storage.objects
  FOR UPDATE USING (bucket_id = 'shop-assets');

CREATE POLICY "Admin delete shop assets" ON storage.objects
  FOR DELETE USING (bucket_id = 'shop-assets');

-- ============================================================
-- SEED DATA
-- ============================================================

INSERT INTO categories (name, icon, color)
SELECT 'Electronics', 'Cpu', '#f59e0b'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Electronics');

INSERT INTO categories (name, icon, color)
SELECT 'Gadgets', 'Smartphone', '#eab308'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Gadgets');

INSERT INTO categories (name, icon, color)
SELECT 'Headphones', 'Headphones', '#d97706'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Headphones');

INSERT INTO categories (name, icon, color)
SELECT 'Speakers', 'Speaker', '#b45309'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Speakers');

INSERT INTO categories (name, icon, color)
SELECT 'Home Appliances', 'Refrigerator', '#92400e'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Home Appliances');

INSERT INTO categories (name, icon, color)
SELECT 'Accessories', 'Cable', '#78350f'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Accessories');

INSERT INTO settings (key, value) VALUES
  ('shop_name', 'Hamza Electronics'),
  ('logo', ''),
  ('banner', ''),
  ('whatsapp', '+918056672225'),
  ('phone', '+918056672225'),
  ('address', '84/3, V.O.C.Street Jeeva Nagar 1st Main Road, Thiyagi Sankaralingam St, Madurai, Tamil Nadu 625011'),
  ('instagram', 'https://www.instagram.com/hamza_electronics.madurai'),
  ('tagline', 'Premium Electronics & Gadgets in Madurai')
ON CONFLICT (key) DO NOTHING;

-- Seed services
INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Home Wiring & Rewiring', 'Complete electrical wiring for new homes and safe rewiring for older properties.', 'Zap', 'Hi, I need a quote for Home Wiring & Rewiring', 1
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Home Wiring & Rewiring');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Fan & Light Installation', 'Professional installation of ceiling fans, LED lights, and decorative fixtures.', 'Fan', 'Hi, I need a quote for Fan & Light Installation', 2
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Fan & Light Installation');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Switch & Socket Replacement', 'Upgrade faulty switches and sockets with modern, safe electrical fittings.', 'ToggleLeft', 'Hi, I need a quote for Switch & Socket Replacement', 3
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Switch & Socket Replacement');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Inverter & UPS Installation', 'Reliable power backup solutions for homes and shops with expert setup.', 'BatteryCharging', 'Hi, I need a quote for Inverter & UPS Installation', 4
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Inverter & UPS Installation');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'CCTV & Security Camera Setup', 'End-to-end CCTV installation with camera placement and configuration.', 'Camera', 'Hi, I need a quote for CCTV & Security Camera Setup', 5
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'CCTV & Security Camera Setup');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Home Theatre & Speaker Setup', 'Immersive home theatre installation with speakers, wiring, and calibration.', 'Tv', 'Hi, I need a quote for Home Theatre & Speaker Setup', 6
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Home Theatre & Speaker Setup');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'AC Installation & Service', 'Split AC installation, servicing, gas refill, and seasonal maintenance.', 'Wind', 'Hi, I need a quote for AC Installation & Service', 7
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'AC Installation & Service');

INSERT INTO services (name, description, icon, whatsapp_message, sort_order)
SELECT 'Appliance Repair & Service', 'Repair for TVs, refrigerators, washing machines, and other home appliances.', 'Wrench', 'Hi, I need a quote for Appliance Repair & Service', 8
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Appliance Repair & Service');

-- Sample products
INSERT INTO products (name, description, price, category_id, images, is_available, specifications)
SELECT
  'Sony WH-1000XM5',
  'Industry-leading noise cancellation with premium sound quality.',
  29990,
  c.id,
  ARRAY['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800'],
  true,
  '{"Brand": "Sony", "Type": "Over-ear", "Battery": "30 hours"}'::jsonb
FROM categories c WHERE c.name = 'Headphones'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Sony WH-1000XM5');

INSERT INTO products (name, description, price, category_id, images, is_available, specifications)
SELECT
  'JBL Flip 6',
  'Portable waterproof Bluetooth speaker with powerful sound.',
  8999,
  c.id,
  ARRAY['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800'],
  true,
  '{"Brand": "JBL", "Type": "Portable Speaker", "Waterproof": "IP67"}'::jsonb
FROM categories c WHERE c.name = 'Speakers'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'JBL Flip 6');

INSERT INTO products (name, description, price, category_id, images, is_available, specifications)
SELECT
  'Samsung Galaxy Buds2 Pro',
  'Intelligent Active Noise Cancellation with Hi-Fi sound.',
  14999,
  c.id,
  ARRAY['https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800'],
  true,
  '{"Brand": "Samsung", "Type": "True Wireless", "ANC": "Yes"}'::jsonb
FROM categories c WHERE c.name = 'Gadgets'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Samsung Galaxy Buds2 Pro');

-- Fix Samsung Galaxy Buds2 Pro image if already seeded with broken URL
UPDATE products
SET images = ARRAY['https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800']
WHERE name = 'Samsung Galaxy Buds2 Pro';

-- ============================================================
-- ADMIN USER SETUP
-- ============================================================
-- Create admin user in Supabase Dashboard → Authentication → Users → Add user:
--   Email: admin@hamzaelectronics.com
--   Password: Hamza@123
--   Auto Confirm User: Yes
--
-- Or run: node scripts/create-admin.mjs (requires SUPABASE_SERVICE_ROLE_KEY in .env.local)
