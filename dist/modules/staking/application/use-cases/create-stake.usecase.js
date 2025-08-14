"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateStakeUseCase = void 0;
const entities_1 = require("../../domain/entities");
class CreateStakeUseCase {
    constructor(stakeRepo) {
        this.stakeRepo = stakeRepo;
    }
    async execute(userId, amount, validatorId) {
        if (amount < 10) {
            throw new Error('Minimum stake amount is 10 tokens');
        }
        const existingStake = await this.stakeRepo.findByUserId(userId);
        if (existingStake) {
            throw new Error('User already has an active stake');
        }
        const stake = new entities_1.Stake(userId, amount, validatorId);
        await this.stakeRepo.save(stake);
    }
}
exports.CreateStakeUseCase = CreateStakeUseCase;
//# sourceMappingURL=create-stake.usecase.js.map