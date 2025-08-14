import { StakeRepository } from '../../domain/repositories/stake.repository';
import { Stake } from '../../domain/entities/stake.entity';
export declare class InMemoryStakeRepository implements StakeRepository {
    private stakes;
    save(stake: Stake): Promise<void>;
    findByUserId(userId: string): Promise<Stake | null>;
    remove(userId: string): Promise<void>;
}
