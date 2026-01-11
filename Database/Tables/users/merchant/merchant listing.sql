CREATE TABLE merchant_listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  merchant_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  currency currency_type NOT NULL,
  available_amount DECIMAL(20, 8) NOT NULL CHECK (available_amount >= 0),
  min_order DECIMAL(20, 8) DEFAULT 10,
  max_order DECIMAL(20, 8),
  fee_percentage DECIMAL(5, 2) DEFAULT 0 CHECK (fee_percentage >= 0 AND fee_percentage <= 3),
  payment_methods TEXT[] DEFAULT ARRAY['bank', 'upi'],
  terms TEXT,  -- Trading terms/instructions
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_merchant_listings_merchant_id ON merchant_listings(merchant_id);
CREATE INDEX idx_merchant_listings_currency ON merchant_listings(currency);
CREATE INDEX idx_merchant_listings_is_active ON merchant_listings(is_active);