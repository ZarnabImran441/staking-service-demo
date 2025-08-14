export class Stake {
  //** Todo : */
  //** User PSQL connection */
  //** we can define the columns here with decoraters */

  constructor(
    public readonly userId: string,
    public amount: number,
    public readonly validatorId: string,
    public readonly startDate: Date = new Date(),
  ) {}
}
