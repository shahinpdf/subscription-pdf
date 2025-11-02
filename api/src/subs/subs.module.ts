import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subscription } from './entities/subscription.entity';
import { Plan } from '../plans/entities/plan.entity';
import { User } from '../auth/entities/user.entity';
import { SubsService } from './subs.service';
import { SubsController } from './subs.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Subscription, Plan, User])],
  providers: [SubsService],
  controllers: [SubsController],
  exports: [SubsService],
})
export class SubsModule {}
