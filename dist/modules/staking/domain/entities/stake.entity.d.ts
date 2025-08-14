export declare class Stake {
    readonly userId: string;
    amount: number;
    readonly validatorId: string;
    readonly startDate: Date;
    constructor(userId: string, amount: number, validatorId: string, startDate?: Date);
}
