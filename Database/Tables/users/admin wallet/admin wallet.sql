CREATE TABLE admin_wallet (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  currency currency_type NOT NULL UNIQUE,
  balance DECIMAL(20, 8) DEFAULT 0,
  total_collected DECIMAL(20, 8) DEFAULT 0,  -- Lifetime fees collected
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Initialize admin wallets
INSERT INTO admin_wallet (currency, balance, total_collected) VALUES 
  ('inrt', 0, 0), 
  ('usdt', 0, 0);