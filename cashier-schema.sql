-- Ayoubi Market & Mall POS / ERP — PostgreSQL Schema & Row-Level Security (Reference)
-- Enforces strict admin authorization exclusively for tafteshok@gmail.com

CREATE TABLE IF NOT EXISTS stores_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  store_name JSONB NOT NULL,
  branch_name JSONB NOT NULL,
  address TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  tax_id TEXT DEFAULT '',
  exchange_rate NUMERIC(12, 2) NOT NULL DEFAULT 1680.00 CHECK (exchange_rate BETWEEN 100 AND 50000),
  rounding_rule TEXT NOT NULL DEFAULT '250' CHECK (rounding_rule IN ('none', '250', '500')),
  receipt_width TEXT NOT NULL DEFAULT '80mm' CHECK (receipt_width IN ('80mm', '58mm', 'A4')),
  scale_prefix TEXT DEFAULT '20',
  scale_plu_length INTEGER DEFAULT 5,
  scale_value_mode TEXT DEFAULT 'weight_grams',
  supervisor_pin_hash TEXT,
  supervisor_pin_salt TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS warehouses (
  id TEXT PRIMARY KEY,
  name JSONB NOT NULL,
  code TEXT UNIQUE NOT NULL,
  address TEXT,
  phone TEXT,
  is_default BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name JSONB NOT NULL,
  icon_key TEXT DEFAULT 'basket',
  color TEXT DEFAULT '#2563eb',
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS suppliers (
  id TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  contact_person TEXT,
  phone TEXT NOT NULL,
  address TEXT,
  tax_id TEXT,
  currency TEXT NOT NULL DEFAULT 'IQD' CHECK (currency IN ('IQD', 'USD')),
  payable_iqd NUMERIC(14, 0) DEFAULT 0,
  payable_usd NUMERIC(14, 2) DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  sku TEXT UNIQUE NOT NULL,
  name JSONB NOT NULL,
  category_id TEXT REFERENCES categories(id),
  brand TEXT,
  barcodes JSONB NOT NULL DEFAULT '[]',
  plu_code TEXT,
  is_scale_item BOOLEAN DEFAULT FALSE,
  unit TEXT NOT NULL CHECK (unit IN ('piece','pack','box','carton','kg','g','liter','meter')),
  cost_price_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  cost_price_usd NUMERIC(14, 2) NOT NULL DEFAULT 0,
  selling_price_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  selling_price_usd NUMERIC(14, 2) NOT NULL DEFAULT 0,
  price_linked_to_usd BOOLEAN DEFAULT FALSE,
  tax_rate NUMERIC(5, 2) DEFAULT 0,
  stock NUMERIC(14, 3) NOT NULL DEFAULT 0,
  warehouse_stock JSONB NOT NULL DEFAULT '{}',
  min_stock NUMERIC(14, 3) NOT NULL DEFAULT 5,
  expiry_date DATE,
  supplier_id TEXT REFERENCES suppliers(id),
  variants JSONB DEFAULT '[]',
  favorite BOOLEAN DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  customer_group TEXT NOT NULL DEFAULT 'retail' CHECK (customer_group IN ('retail','wholesale','vip')),
  credit_limit_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  balance_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  store_credit_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  loyalty_points INTEGER NOT NULL DEFAULT 0,
  total_spend_iqd NUMERIC(14, 0) NOT NULL DEFAULT 0,
  ledger JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS shifts (
  id TEXT PRIMARY KEY,
  shift_no TEXT UNIQUE NOT NULL,
  branch_id TEXT REFERENCES warehouses(id),
  cashier_uid TEXT NOT NULL,
  cashier_name TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('open','closed')),
  opening_float_iqd NUMERIC(14, 0) DEFAULT 0,
  opening_float_usd NUMERIC(14, 2) DEFAULT 0,
  expected_cash_iqd NUMERIC(14, 0) DEFAULT 0,
  counted_cash_iqd NUMERIC(14, 0),
  variance_iqd NUMERIC(14, 0),
  drawer_events JSONB DEFAULT '[]',
  opened_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS sales_invoices (
  id TEXT PRIMARY KEY,
  invoice_no TEXT UNIQUE NOT NULL,
  branch_id TEXT REFERENCES warehouses(id),
  shift_id TEXT REFERENCES shifts(id),
  cashier_uid TEXT NOT NULL,
  customer_id TEXT REFERENCES customers(id),
  items JSONB NOT NULL,
  subtotal_iqd NUMERIC(14, 0) NOT NULL,
  bill_discount_iqd NUMERIC(14, 0) DEFAULT 0,
  tax_iqd NUMERIC(14, 0) DEFAULT 0,
  grand_total_iqd NUMERIC(14, 0) NOT NULL,
  grand_total_usd NUMERIC(14, 2) NOT NULL,
  exchange_rate NUMERIC(12, 2) NOT NULL,
  payments JSONB NOT NULL,
  credit_amount_iqd NUMERIC(14, 0) DEFAULT 0,
  profit_iqd NUMERIC(14, 0) DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('completed','refunded','partial_refund','voided')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id TEXT PRIMARY KEY,
  action TEXT NOT NULL,
  actor_email TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  target TEXT,
  old_value TEXT,
  new_value TEXT,
  device_info TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Example RLS Policies (Supabase / Postgres)
ALTER TABLE stores_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE sales_invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY admin_only_settings ON stores_settings
  FOR ALL USING (auth.jwt() ->> 'email' = 'tafteshok@gmail.com');

CREATE POLICY admin_write_products ON products
  FOR ALL USING (auth.jwt() ->> 'email' = 'tafteshok@gmail.com');

CREATE POLICY audit_insert_only ON audit_logs
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY audit_admin_read ON audit_logs
  FOR SELECT USING (auth.jwt() ->> 'email' = 'tafteshok@gmail.com');
