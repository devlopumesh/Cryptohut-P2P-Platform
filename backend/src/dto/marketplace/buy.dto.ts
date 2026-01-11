import { IsNumber, Min } from 'class-validator';

export class BuyUSDTDto {
  @IsNumber({}, { message: 'Listing ID must be a number' })
  listingId: number;

  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(10, { message: 'Minimum purchase is 10 USDT' })
  amount: number;
}
