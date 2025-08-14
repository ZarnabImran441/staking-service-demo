import { Stake } from '../entities';

//** Abstraction concept */
//** we can use typeorm here as well but for now for learning lets use custom */
export abstract class StakeRepository {
  abstract save(stake: Stake): Promise<void>;
  abstract findByUserId(userId: string): Promise<Stake | null>;
  abstract remove(userId: string): Promise<void>;
}
