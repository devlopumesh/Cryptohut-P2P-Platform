import { IsNumber, IsString } from 'class-validator';

export class ConfirmEscrowDto {
  @IsNumber({}, { message: 'Escrow ID must be a number' })
  escrowId: number;

  @IsString({ message: 'Proof URL must be a string' })
  proofUrl: string;
}
