import { CreateStakeDto } from './dto';
export declare class StakingController {
    private readonly createStakeUseCase;
    constructor();
    createStake(body: CreateStakeDto): Promise<{
        message: string;
    }>;
}
