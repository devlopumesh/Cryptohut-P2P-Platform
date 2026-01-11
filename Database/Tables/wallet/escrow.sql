CREATE TABLE escrow (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  buyer_id UUID REFERENCES users(id) NOT NULL,
  seller_id UUID REFERENCES users(id) NOT NULL,
  currency currency_type NOT NULL,
  amount DECIMAL(20, 8) NOT NULL CHECK (amount > 0),
  status TEXT DEFAULT 'locked' CHECK (status IN ('locked', 'released', 'refunded', 'disputed')),
  locked_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '15 minutes'),
  released_at TIMESTAMPTZ,
  released_by UUID REFERENCES users(id),
  dispute_reason TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_escrow_buyer_id ON escrow(buyer_id);
CREATE INDEX idx_escrow_seller_id ON escrow(seller_id);
CREATE INDEX idx_escrow_status ON escrow(status);
CREATE INDEX idx_escrow_expires_at ON escrow(expires_at);
CREATE INDEX idx_escrow_order_id ON escrow(order_id);