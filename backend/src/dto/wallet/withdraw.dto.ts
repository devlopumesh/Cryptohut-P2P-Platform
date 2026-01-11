import { IsString, IsNumber, Min, Matches } from 'class-validator';

export class WithdrawDto {
  @IsString({ message: 'Recipient address must be a string' })
  @Matches(/^0x[a-fA-F0-9]{40}$/, {
    message: 'Recipient address must be a valid Ethereum address',
  })
  toAddress: string;

  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(1, { message: 'Minimum withdrawal is 1 USDT (fee: $1)' })
  amount: number;

  @IsString({ message: 'Blockchain must be a string' })
  blockchain: 'polygon' | 'ethereum' | 'tron';
}
