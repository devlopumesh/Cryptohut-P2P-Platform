import { Module } from '@nestjs/common';
import { BlockchainService } from './blockchain.service';
import { WalletBlockchainController } from './controllers/wallet.blockchain.controller';
import { EscrowBlockchainController } from './controllers/escrow.blockchain.controller';
import { LiquidityBlockchainController } from './controllers/liquidity.blockchain.controller';
import { MarketplaceBlockchainController } from './controllers/marketplace.blockchain.controller';

@Module({
  providers: [BlockchainService],
  controllers: [
    WalletBlockchainController,
    EscrowBlockchainController,
    LiquidityBlockchainController,
    MarketplaceBlockchainController,
  ],
  exports: [BlockchainService],
})
export class BlockchainModule {}
