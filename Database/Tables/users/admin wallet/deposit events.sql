CREATE TABLE deposit_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  webhook_id TEXT,
  user_id UUID REFERENCES users(id),
  address TEXT NOT NULL,
  network blockchain_network NOT NULL,
  tx_hash TEXT NOT NULL,
  amount DECIMAL(20, 8) NOT NULL,
  token_address TEXT,  -- USDT contract address
  block_number BIGINT,
  confirmations INTEGER DEFAULT 0,
  required_confirmations INTEGER DEFAULT 12,
  is_processed BOOLEAN DEFAULT FALSE,
  processed_at TIMESTAMPTZ,
  raw_payload JSONB,
  received_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_deposit_events_address ON deposit_events(address);
CREATE INDEX idx_deposit_events_tx_hash ON deposit_events(tx_hash);
CREATE INDEX idx_deposit_events_user_id ON deposit_events(user_id);
CREATE INDEX idx_deposit_events_is_processed ON deposit_events(is_processed);
CREATE INDEX idx_deposit_events_received_at ON deposit_events(received_at DESC);