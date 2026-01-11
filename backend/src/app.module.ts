import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { WalletModule } from './modules/wallet/wallet.module';
import { EscrowModule } from './modules/escrow/escrow.module';
import { TransactionModule } from './modules/transaction/transaction.module';
import { LiquidityModule } from './modules/liquidity/liquidity.module';
import { MarketplaceModule } from './modules/marketplace/marketplace.module';
import { AdminModule } from './modules/admin/admin.module';
import { BlockchainModule } from './modules/blockchain/blockchain.module';
import { ENV } from './config/env';
import { User } from './models/User';
import { Merchant } from './models/Merchant';
import { Wallet } from './models/Wallet';
import { Transaction } from './models/Transaction';
import { Escrow } from './models/Escrow';
import { Token } from './models/Token';
import { Fee } from './models/Fee';
import { Employee } from './models/Employee';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: ENV.DB_HOST || 'localhost',
      port: ENV.DB_PORT || 5432,
      username: ENV.DB_USERNAME || 'postgres',
      password: ENV.DB_PASSWORD || 'password',
      database: ENV.DB_NAME || 'crypto_platform',
      entities: [User, Merchant, Wallet, Transaction, Escrow, Token, Fee, Employee],
      synchronize: true,
      logging: false,
    }),
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000,
        limit: 3,
      },
      {
        name: 'long',
        ttl: 60000,
        limit: 100,
      },
    ]),
    AuthModule,
    UserModule,
    WalletModule,
    EscrowModule,
    TransactionModule,
    LiquidityModule,
    MarketplaceModule,
    AdminModule,
    BlockchainModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
