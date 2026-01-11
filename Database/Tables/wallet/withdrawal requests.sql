CREATE TABLE withdrawal_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  network blockchain_network NOT NULL,
  amount DECIMAL(20, 8) NOT NULL CHECK (amount > 0),
  fee DECIMAL(20, 8) DEFAULT 1,  -- $1 flat fee
  to_address TEXT NOT NULL,
  status transaction_status DEFAULT 'pending',
  tx_hash TEXT,
  processed_by UUID REFERENCES users(id),
  processed_at TIMESTAMPTZ,
  failure_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_withdrawal_requests_user_id ON withdrawal_requests(user_id);
CREATE INDEX idx_withdrawal_requests_status ON withdrawal_requests(status);
CREATE INDEX idx_withdrawal_requests_created_at ON withdrawal_requests(created_at DESC);