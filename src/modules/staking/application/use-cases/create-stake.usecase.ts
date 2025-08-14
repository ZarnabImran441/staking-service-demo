import { StakeRepository } from '../../domain/repositories';
import { Stake } from '../../domain/entities';

export class CreateStakeUseCase {
  constructor(private readonly stakeRepo: StakeRepository) {}

  async execute(
    userId: string,
    amount: number,
    validatorId: string,
  ): Promise<void> {
    if (amount < 10) {
      throw new Error('Minimum stake amount is 10 tokens');
    }

    const existingStake = await this.stakeRepo.findByUserId(userId);
    if (existingStake) {
      throw new Error('User already has an active stake');
    }

    const stake = new Stake(userId, amount, validatorId);
    await this.stakeRepo.save(stake);
  }
}
