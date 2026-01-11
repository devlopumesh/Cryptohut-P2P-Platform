CREATE TABLE platform_fees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  fee_type TEXT NOT NULL CHECK (fee_type IN ('trading', 'withdrawal', 'merchant')),
  amount DECIMAL(20, 8) NOT NULL,
  currency currency_type NOT NULL,
  from_user_id UUID REFERENCES users(id),
  trade_id UUID REFERENCES trades(id),
  transaction_id UUID REFERENCES transactions(id),
  collected_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_platform_fees_fee_type ON platform_fees(fee_type);
CREATE INDEX idx_platform_fees_collected_at ON platform_fees(collected_at DESC);
CREATE INDEX idx_platform_fees_currency ON platform_fees(currency);