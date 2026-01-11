CREATE TABLE tatum_webhooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  webhook_id TEXT UNIQUE,  -- Tatum's webhook ID
  address TEXT NOT NULL,
  network blockchain_network NOT NULL,
  user_id UUID REFERENCES users(id),
  event_type TEXT DEFAULT 'incoming',
  is_active BOOLEAN DEFAULT TRUE,
  last_triggered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_tatum_webhooks_address ON tatum_webhooks(address);
CREATE INDEX idx_tatum_webhooks_webhook_id ON tatum_webhooks(webhook_id);
CREATE INDEX idx_tatum_webhooks_user_id ON tatum_webhooks(user_id);