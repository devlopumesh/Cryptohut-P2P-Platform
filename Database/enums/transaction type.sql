CREATE TYPE transaction_type AS ENUM (
  'deposit',
  'withdrawal',
  'inrt_credit',
  'inrt_transfer',
  'trade_buy',
  'trade_sell',
  'escrow_lock',
  'escrow_release',
  'fee_collected'
);