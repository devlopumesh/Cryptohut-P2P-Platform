CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('buy', 'sell')),
  sell_currency currency_type NOT NULL,
  buy_currency currency_type NOT NULL,
  amount DECIMAL(20, 8) NOT NULL CHECK (amount > 0),
  filled_amount DECIMAL(20, 8) DEFAULT 0,
  price_per_unit DECIMAL(20, 8) NOT NULL,
  fee_percentage DECIMAL(5, 2) DEFAULT 0.1,
  status order_status DEFAULT 'open',
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_type ON orders(type);
CREATE INDEX idx_orders_sell_currency ON orders(sell_currency);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);