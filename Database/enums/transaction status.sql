CREATE TYPE transaction_status AS ENUM (
  'pending', 'processing', 'completed', 'failed', 'cancelled'
);