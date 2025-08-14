import { Module } from '@nestjs/common';
import { StakingModule } from './modules/staking/staking.module';

@Module({
  imports: [StakingModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
