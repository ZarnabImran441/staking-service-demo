import { Stake } from '../entities';
export declare abstract class StakeRepository {
    abstract save(stake: Stake): Promise<void>;
    abstract findByUserId(userId: string): Promise<Stake | null>;
    abstract remove(userId: string): Promise<void>;
}
