CREATE TABLE merchant_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  trade_id UUID REFERENCES trades(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, trade_id)  -- One rating per trade
);

CREATE INDEX idx_merchant_ratings_merchant_id ON merchant_ratings(merchant_id);
CREATE INDEX idx_merchant_ratings_rating ON merchant_ratings(rating);