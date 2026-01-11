-- 2. Check if user is admin or employee
CREATE OR REPLACE FUNCTION is_staff(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM user_roles
    WHERE user_id = _user_id
      AND role IN ('admin', 'employee')
  )
$$;

-- 3. Get user's highest role
CREATE OR REPLACE FUNCTION get_user_role(_user_id UUID)
RETURNS app_role
LANGUAGE sql
STABLE
AS $$
  SELECT role
  FROM user_roles
  WHERE user_id = _user_id
  ORDER BY 
    CASE role
      WHEN 'admin' THEN 1
      WHEN 'employee' THEN 2
      WHEN 'merchant' THEN 3
      WHEN 'user' THEN 4
    END
  LIMIT 1
$$;

-- 4. Check if user is an approved merchant
CREATE OR REPLACE FUNCTION is_approved_merchant(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM merchant_kyc
    WHERE user_id = _user_id
      AND status = 'approved'
  )
$$;

-- 5. Get merchant rating average
CREATE OR REPLACE FUNCTION get_merchant_rating(_merchant_id UUID)
RETURNS DECIMAL(3, 2)
LANGUAGE sql
STABLE
AS $$
  SELECT COALESCE(AVG(rating)::DECIMAL(3, 2), 0)
  FROM merchant_ratings
  WHERE merchant_id = _merchant_id
$$;

-- 6. Get merchant total trades count
CREATE OR REPLACE FUNCTION get_merchant_trade_count(_merchant_id UUID)
RETURNS INTEGER
LANGUAGE sql
STABLE
AS $$
  SELECT COUNT(*)::INTEGER
  FROM trades
  WHERE seller_id = _merchant_id
$$;


