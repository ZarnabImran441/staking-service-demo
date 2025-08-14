//** Interface = controllers */
import { Body, Controller, Post } from '@nestjs/common';
import { CreateStakeUseCase } from '../application/use-cases';
import { InMemoryStakeRepository } from '../infrastructure/presistence';
import { CreateStakeDto } from './dto';

@Controller('staking')
export class StakingController {
  private readonly createStakeUseCase: CreateStakeUseCase;

  constructor() {
    const stakeRepo = new InMemoryStakeRepository();
    this.createStakeUseCase = new CreateStakeUseCase(stakeRepo);
  }

  @Post()
  async createStake(@Body() body: CreateStakeDto) {
    await this.createStakeUseCase.execute(
      body.userId,
      body.amount,
      body.validatorId,
    );
    return { message: 'Stake created successfully' };
  }
}
