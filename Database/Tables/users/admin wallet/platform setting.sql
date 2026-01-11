CREATE TABLE platform_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES users(id),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Initialize platform settings
INSERT INTO platform_settings (key, value, description) VALUES
  ('trading_fee_percentage', '0.1', 'Fee percentage for INRT/USDT trades'),
  ('withdrawal_fee_usdt', '1', 'Flat fee in USDT for withdrawals'),
  ('min_withdrawal_usdt', '10', 'Minimum USDT withdrawal amount'),
  ('max_withdrawal_usdt', '10000', 'Maximum USDT withdrawal amount per tx'),
  ('escrow_timeout_minutes', '15', 'Time before escrow expires'),
  ('otp_expiry_minutes', '5', 'OTP code expiry time'),
  ('max_otp_attempts', '3', 'Maximum OTP verification attempts'),
  ('required_confirmations_bsc', '12', 'Required confirmations for BSC'),
  ('required_confirmations_polygon', '128', 'Required confirmations for Polygon'),
  ('maintenance_mode', 'false', 'Platform maintenance mode'),
  ('usdt_contract_bsc', '"0x55d398326f99059fF775485246999027B3197955"', 'USDT contract on BSC'),
  ('usdt_contract_polygon', '"0xc2132D05D31c914a87C6611C10748AEb04B58e8F"', 'USDT contract on Polygon');