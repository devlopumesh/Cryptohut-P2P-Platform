import { IsNumber, Min } from 'class-validator';

export class BuyINRTDto {
  @IsNumber({}, { message: 'Offer ID must be a number' })
  offerId: number;

  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(0.001, { message: 'Amount must be greater than 0.001 INRT' })
  amount: number;
}
