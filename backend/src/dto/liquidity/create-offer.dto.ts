import { IsString, IsNumber, Min, Max } from 'class-validator';

export class CreateOfferDto {
  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(1, { message: 'Minimum offer is 1 INRT' })
  amount: number;

  @IsNumber({}, { message: 'Price per INRT must be a number' })
  @Min(0.8, { message: 'Price must be at least 0.8 INR/INRT' })
  @Max(1.5, { message: 'Price must not exceed 1.5 INR/INRT' })
  pricePerINRT: number;

  @IsString({ message: 'Payment method must be a string' })
  paymentMethod: 'upi' | 'bank' | 'netbanking';

  @IsString({ message: 'Blockchain must be a string' })
  blockchain: 'polygon' | 'ethereum' | 'tron';
}
