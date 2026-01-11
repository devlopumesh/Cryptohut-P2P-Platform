import { IsString, IsNumber, Min } from 'class-validator';

export class InitiateEscrowDto {
  @IsNumber({}, { message: 'Merchant ID must be a number' })
  merchantId: number;

  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(1, { message: 'Minimum escrow amount is 1 USDT' })
  amount: number;

  @IsString({ message: 'Payment method must be a string' })
  paymentMethod: 'upi' | 'bank' | 'netbanking';

  @IsString({ message: 'Blockchain must be a string' })
  blockchain: 'polygon' | 'ethereum' | 'tron';
}
