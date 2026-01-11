import { IsString, IsNumber, Min, Matches } from 'class-validator';

export class TransferDto {
  @IsString({ message: 'Recipient address must be a string' })
  @Matches(/^0x[a-fA-F0-9]{40}$/, {
    message: 'Recipient address must be a valid Ethereum address',
  })
  toAddress: string;

  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(0.001, { message: 'Amount must be greater than 0.001' })
  amount: number;

  @IsString({ message: 'Token must be INRT or USDT' })
  token: 'INRT' | 'USDT';

  @IsString({ message: 'Blockchain must be a string' })
  blockchain: 'polygon' | 'ethereum' | 'tron';
}
