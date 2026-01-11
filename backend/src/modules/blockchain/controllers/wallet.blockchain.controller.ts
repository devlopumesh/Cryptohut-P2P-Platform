import { Controller, Post, Get, Param, Body, Query } from '@nestjs/common';
import { BlockchainService } from '../blockchain.service';

@Controller('wallet/blockchain')
export class WalletBlockchainController {
  constructor(private readonly blockchainService: BlockchainService) {}

  // 1. Create Wallet
  @Post('create')
  async createWallet(@Query('network') network: 'BSC' | 'POLYGON' = 'BSC') {
    return this.blockchainService.createWallet(network);
  }

  // 2. Get Wallet Balance
  @Get('balance/:address')
  async getBalance(
    @Param('address') address: string,
    @Query('network') network: 'BSC' | 'POLYGON' = 'BSC',
    @Query('token') token: string = 'INRT'
  ) {
    return this.blockchainService.getBalance(address, network, token);
  }

  // 3. Transfer INRT
  @Post('transfer-inrt')
  async transferINRT(
    @Body() body: { fromAddress: string; toAddress: string; amount: number; network?: 'BSC' | 'POLYGON' }
  ) {
    return this.blockchainService.transferToken(
      body.fromAddress,
      body.toAddress,
      body.amount,
      'INRT',
      body.network || 'BSC'
    );
  }

  // 4. Transfer USDT
  @Post('transfer-usdt')
  async transferUSDT(
    @Body() body: { fromAddress: string; toAddress: string; amount: number; network?: 'BSC' | 'POLYGON' }
  ) {
    return this.blockchainService.transferToken(
      body.fromAddress,
      body.toAddress,
      body.amount,
      'USDT',
      body.network || 'BSC'
    );
  }

  // 5. Withdraw USDT
  @Post('withdraw-usdt')
  async withdrawUSDT(@Body() body: { address: string; amount: number; network?: 'BSC' | 'POLYGON' }) {
    return {
      success: true,
      message: 'Withdrawal initiated',
      address: body.address,
      amount: body.amount,
      fee: 1, // $1 withdrawal fee
      network: body.network || 'BSC',
    };
  }

  // 6. Transaction History
  @Get('history/:address')
  async getTransactionHistory(
    @Param('address') address: string,
    @Query('network') network: 'BSC' | 'POLYGON' = 'BSC'
  ) {
    return {
      address,
      network,
      transactions: [],
    };
  }

  // 7. Wallet Status
  @Get('status/:address')
  async getWalletStatus(
    @Param('address') address: string,
    @Query('network') network: 'BSC' | 'POLYGON' = 'BSC'
  ) {
    return {
      address,
      network,
      status: 'active',
      isVerified: true,
    };
  }

  // 8. Estimate Gas
  @Post('estimate-gas')
  async estimateGas(
    @Body() body: { fromAddress: string; toAddress: string; amount: number; token: string; network?: 'BSC' | 'POLYGON' }
  ) {
    return {
      token: body.token,
      amount: body.amount,
      estimatedGas: '21000',
      gasPrice: '5', // in gwei
      totalGasCost: '0.000105', // in BNB/MATIC
      network: body.network || 'BSC',
    };
  }

  // 9. Get Network Config
  @Get('network-config')
  async getNetworkConfig(@Query('network') network: 'BSC' | 'POLYGON' = 'BSC') {
    return this.blockchainService.getNetworkConfig(network);
  }
}
