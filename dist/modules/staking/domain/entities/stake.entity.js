"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Stake = void 0;
class Stake {
    constructor(userId, amount, validatorId, startDate = new Date()) {
        this.userId = userId;
        this.amount = amount;
        this.validatorId = validatorId;
        this.startDate = startDate;
    }
}
exports.Stake = Stake;
//# sourceMappingURL=stake.entity.js.map