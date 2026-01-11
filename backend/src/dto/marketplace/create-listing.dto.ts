import { IsString, IsNumber, Min } from 'class-validator';

export class CreateListingDto {
  @IsNumber({}, { message: 'Amount must be a number' })
  @Min(10, { message: 'Minimum listing is 10 USDT' })
  amount: number;

  @IsNumber({}, { message: 'Price per USDT must be a number' })
  @Min(80, { message: 'Price must be at least 80 INR/USDT' })
  pricePerUSDT: number;

  @IsString({ message: 'Description must be a string' })
  description: string;

  @IsString({ message: 'Blockchain must be a string' })
  blockchain: 'polygon' | 'ethereum' | 'tron';
}
