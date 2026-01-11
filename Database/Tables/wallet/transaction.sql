CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  type transaction_type NOT NULL,
  currency currency_type NOT NULL,
  amount DECIMAL(20, 8) NOT NULL CHECK (amount > 0),
  fee DECIMAL(20, 8) DEFAULT 0,
  status transaction_status DEFAULT 'pending',
  
  -- Blockchain specific (for USDT)
  network blockchain_network,
  tx_hash TEXT,
  from_address TEXT,
  to_address TEXT,
  block_number BIGINT,
  confirmations INTEGER DEFAULT 0,
  
  -- Related entities
  related_order_id UUID,
  related_escrow_id UUID,
  
  -- Metadata
  description TEXT,
  metadata JSONB DEFAULT '{}',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_type ON transactions(type);
CREATE INDEX idx_transactions_status ON transactions(status);
CREATE INDEX idx_transactions_currency ON transactions(currency);
CREATE INDEX idx_transactions_tx_hash ON transactions(tx_hash);
CREATE INDEX idx_transactions_created_at ON transactions(created_at DESC);