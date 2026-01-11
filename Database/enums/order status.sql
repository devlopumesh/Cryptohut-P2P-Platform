CREATE TYPE order_status AS ENUM (
  'open', 'partially_filled', 'filled', 'cancelled'
);