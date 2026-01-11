CREATE TABLE inrt_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  balance DECIMAL(20, 8) DEFAULT 0 CHECK (balance >= 0),
  locked_balance DECIMAL(20, 8) DEFAULT 0 CHECK (locked_balance >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_inrt_wallets_user_id ON inrt_wallets(user_id);