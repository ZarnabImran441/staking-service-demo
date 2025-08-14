"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryStakeRepository = void 0;
class InMemoryStakeRepository {
    constructor() {
        this.stakes = new Map();
    }
    async save(stake) {
        this.stakes.set(stake.userId, stake);
    }
    async findByUserId(userId) {
        return this.stakes.get(userId) || null;
    }
    async remove(userId) {
        this.stakes.delete(userId);
    }
}
exports.InMemoryStakeRepository = InMemoryStakeRepository;
//# sourceMappingURL=in-memory-stake.repository.js.map