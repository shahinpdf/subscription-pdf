import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Plan } from '../../plans/entities/plan.entity';

export type SubscriptionStatus = 'active' | 'expired' | 'canceled';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => User, (u) => u.subscriptions, { eager: true })
  user!: User;

  @ManyToOne(() => Plan, (p) => p.subscriptions, { eager: true })
  plan!: Plan;

  @Column({ type: 'varchar', default: 'active' })
  status!: SubscriptionStatus;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ type: 'timestamp', nullable: true })
  validUntil!: Date | null;
}
