-- ============================================
-- VIEWS FOR COMMON QUERIES
-- ============================================

-- User with roles view
CREATE OR REPLACE VIEW user_with_roles AS
SELECT 
  u.*,
  ARRAY_AGG(ur.role) as roles,
  get_user_role(u.id) as primary_role
FROM users u
LEFT JOIN user_roles ur ON u.id = ur.user_id
GROUP BY u.id;

-- Merchant stats view
CREATE OR REPLACE VIEW merchant_stats AS
SELECT 
  u.id,
  u.email,
  u.full_name,
  mk.status as kyc_status,
  get_merchant_rating(u.id) as rating,
  get_merchant_trade_count(u.id) as total_trades,
  COUNT(DISTINCT ml.id) as active_listings
FROM users u
JOIN user_roles ur ON u.id = ur.user_id AND ur.role = 'merchant'
LEFT JOIN merchant_kyc mk ON u.id = mk.user_id
LEFT JOIN merchant_listings ml ON u.id = ml.merchant_id AND ml.is_active = TRUE
GROUP BY u.id, u.email, u.full_name, mk.status;

-- Daily revenue view
CREATE OR REPLACE VIEW daily_revenue AS
SELECT 
  DATE(collected_at) as date,
  fee_type,
  currency,
  SUM(amount) as total_amount,
  COUNT(*) as transaction_count
FROM platform_fees
GROUP BY DATE(collected_at), fee_type, currency
ORDER BY date DESC;

SELECT 'All views created successfully' AS status;
