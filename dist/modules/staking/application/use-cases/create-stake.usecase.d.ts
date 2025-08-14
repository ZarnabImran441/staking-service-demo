import { StakeRepository } from '../../domain/repositories';
export declare class CreateStakeUseCase {
    private readonly stakeRepo;
    constructor(stakeRepo: StakeRepository);
    execute(userId: string, amount: number, validatorId: string): Promise<void>;
}
