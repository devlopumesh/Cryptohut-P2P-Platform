import { Controller, Post, Get, Param, Body, Query } from '@nestjs/common';
import { BlockchainService } from '../blockchain.service';

@Controller('escrow/blockchain')
export class EscrowBlockchainController {
  constructor(private readonly blockchainService: BlockchainService) {}

  // 1. Initiate Escrow
  @Post('initiate')
  async initiateEscrow(
    @Body() body: { buyerAddress: string; sellerAddress: string; amount: number; token: string; network?: 'BSC' | 'POLYGON' }
  ) {
    return this.blockchainService.initiateEscrow(
      body.buyerAddress,
      body.sellerAddress,
      body.amount,
      body.token,
      body.network || 'BSC'
    );
  }

  // 2. Confirm Escrow
  @Post('confirm')
  async confirmEscrow(@Body() body: { escrowId: string }) {
    return this.blockchainService.confirmEscrow(body.escrowId);
  }

  // 3. Refund Escrow
  @Post('refund')
  async refundEscrow(@Body() body: { escrowId: string }) {
    return {
      success: true,
      escrowId: body.escrowId,
      status: 'refunded',
      txHash: '0x' + 'd'.repeat(64),
    };
  }

  // 4. Upload Proof
  @Post('upload-proof')
  async uploadProof(
    @Body() body: { escrowId: string; proofUrl: string; proofType: string }
  ) {
    return {
      success: true,
      escrowId: body.escrowId,
      proofUrl: body.proofUrl,
      proofType: body.proofType,
      uploadedAt: new Date(),
    };
  }

  // 5. Get Escrow Status
  @Get('status/:escrowId')
  async getEscrowStatus(@Param('escrowId') escrowId: string) {
    return {
      escrowId,
      status: 'active',
      expiresAt: new Date(Date.now() + 20 * 60000),
    };
  }

  // 6. Auto Refund (triggered when 20 mins expired)
  @Post('auto-refund')
  async autoRefund(@Body() body: { escrowId: string }) {
    return {
      success: true,
      escrowId: body.escrowId,
      status: 'auto_refunded',
      reason: 'Escrow timeout (20 minutes)',
      txHash: '0x' + 'e'.repeat(64),
    };
  }
}
