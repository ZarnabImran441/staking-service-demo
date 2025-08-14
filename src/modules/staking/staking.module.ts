import { Module } from '@nestjs/common';
import { StakingController } from './interface';

@Module({
  controllers: [StakingController],
})
export class StakingModule {}
