CREATE TABLE usdt_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  network blockchain_network NOT NULL,
  address TEXT NOT NULL,
  encrypted_private_key TEXT NOT NULL,  -- AES-256 encrypted
  encryption_iv TEXT NOT NULL,
  balance DECIMAL(20, 8) DEFAULT 0,
  last_synced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, network),
  UNIQUE (address)
);
CREATE INDEX idx_usdt_wallets_user_id ON usdt_wallets(user_id);
CREATE INDEX idx_usdt_wallets_address ON usdt_wallets(address);
CREATE INDEX idx_usdt_wallets_network ON usdt_wallets(network);