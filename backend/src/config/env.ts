import { config } from 'dotenv';

config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  // PostgreSQL Configuration
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInt(process.env.DB_PORT || '5432', 10),
  DB_USERNAME: process.env.DB_USERNAME || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'password',
  DB_NAME: process.env.DB_NAME || 'crypto_platform',
  // JWT Configuration
  JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret_key_change_in_production',
  JWT_EXPIRY: process.env.JWT_EXPIRY || '24h',
  // Blockchain Configuration
  BLOCKCHAIN_NETWORK: (process.env.BLOCKCHAIN_NETWORK || 'BSC') as 'BSC' | 'POLYGON',
  TATUM_API_KEY: process.env.TATUM_API_KEY || '',
  // Platform Configuration
  ESCROW_FEE: parseFloat(process.env.ESCROW_FEE || '0.001'), // 0.1%
  WITHDRAWAL_FEE: parseFloat(process.env.WITHDRAWAL_FEE || '1'), // $1 USD
  LIQUIDITY_FEE: parseFloat(process.env.LIQUIDITY_FEE || '0.001'), // 0.1%
  MARKETPLACE_FEE: parseFloat(process.env.MARKETPLACE_FEE || '0.001'), // 0.1%
  INRT_RATE: parseFloat(process.env.INRT_RATE || '1'), // 1 INRT = 1 INR
  ESCROW_TIMEOUT_MINUTES: parseInt(process.env.ESCROW_TIMEOUT_MINUTES || '20', 10),
  // Token Addresses
  INRT_TOKEN_ADDRESS: process.env.INRT_TOKEN_ADDRESS || '',
  USDT_TOKEN_ADDRESS: process.env.USDT_TOKEN_ADDRESS || '',
  // Environment
  NODE_ENV: process.env.NODE_ENV || 'development',
};