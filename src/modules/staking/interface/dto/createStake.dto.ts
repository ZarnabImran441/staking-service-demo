import { IsString, IsNumber, Min } from 'class-validator';

export class CreateStakeDto {
  @IsString()
  userId: string;

  @IsNumber()
  @Min(10, { message: 'Minimum stake amount is 10 tokens' })
  amount: number;

  @IsString()
  validatorId: string;
}
