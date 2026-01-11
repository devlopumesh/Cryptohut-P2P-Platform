import { DataSource } from 'typeorm';
import { ENV } from './env';
import { User } from '../models/User';
import { Merchant } from '../models/Merchant';
import { Wallet } from '../models/Wallet';
import { Transaction } from '../models/Transaction';
import { Escrow } from '../models/Escrow';
import { Token } from '../models/Token';
import { Fee } from '../models/Fee';
import { Employee } from '../models/Employee';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: ENV.DB_HOST,
  port: ENV.DB_PORT,
  username: ENV.DB_USERNAME,
  password: ENV.DB_PASSWORD,
  database: ENV.DB_NAME,
  synchronize: ENV.NODE_ENV === 'development',
  logging: ENV.NODE_ENV === 'development',
  entities: [User, Merchant, Wallet, Transaction, Escrow, Token, Fee, Employee],
  migrations: ['src/migrations/*.ts'],
  subscribers: ['src/subscribers/*.ts'],
});

export const initDatabase = async () => {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
      console.log('✓ PostgreSQL Database connected successfully');
      
      // Run migrations in production
      if (ENV.NODE_ENV === 'production') {
        await AppDataSource.runMigrations();
        console.log('✓ Migrations executed');
      }
    }
  } catch (error) {
    console.error('✗ Database connection failed:', error);
    throw error;
  }
};

export default AppDataSource;