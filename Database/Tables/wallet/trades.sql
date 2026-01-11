CREATE TABLE trades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id),
  escrow_id UUID REFERENCES escrow(id),
  buyer_id UUID REFERENCES users(id),
  seller_id UUID REFERENCES users(id),
  buy_currency currency_type NOT NULL,
  sell_currency currency_type NOT NULL,
  amount DECIMAL(20, 8) NOT NULL,
  price DECIMAL(20, 8) NOT NULL,
  buyer_fee DECIMAL(20, 8) DEFAULT 0,
  seller_fee DECIMAL(20, 8) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_trades_buyer_id ON trades(buyer_id);
CREATE INDEX idx_trades_seller_id ON trades(seller_id);
CREATE INDEX idx_trades_created_at ON trades(created_at DESC);