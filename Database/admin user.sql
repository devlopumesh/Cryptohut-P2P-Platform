-- ============================================
-- CREATE FIRST ADMIN USER
-- ============================================

-- Password: Admin@123 (change this in production!)
INSERT INTO users (email, password_hash, full_name, is_email_verified)
VALUES (
  'admin@cryptohut.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.q4Y3x9KqQqQ9Gy',
  'Admin User',
  TRUE
)
ON CONFLICT (email) DO NOTHING;  -- Skip if already exists

-- Make them admin (the trigger already gave them 'user' role)
INSERT INTO user_roles (user_id, role)
SELECT id, 'admin' FROM users WHERE email = 'admin@cryptohut.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify admin was created
SELECT u.email, array_agg(ur.role) as roles
FROM users u
JOIN user_roles ur ON u.id = ur.user_id
WHERE u.email = 'admin@cryptohut.com'
GROUP BY u.email;
