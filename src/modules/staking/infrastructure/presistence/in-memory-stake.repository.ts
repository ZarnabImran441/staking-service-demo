import { StakeRepository } from '../../domain/repositories/stake.repository';
import { Stake } from '../../domain/entities/stake.entity';

//** abstraction  */
//** this class should have all functions of StakeRepository */
//** we can also use the typeorm here or custom functions */
export class InMemoryStakeRepository implements StakeRepository {
  private stakes = new Map<string, Stake>();

  async save(stake: Stake): Promise<void> {
    this.stakes.set(stake.userId, stake);
  }

  async findByUserId(userId: string): Promise<Stake | null> {
    return this.stakes.get(userId) || null;
  }

  async remove(userId: string): Promise<void> {
    this.stakes.delete(userId);
  }
}
