import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Plan } from '../plans/plan.entity';
import { User } from '../auth/entities/user.entity';

export type SubscriptionStatus = 'active' | 'expired' | 'canceled';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, (user) => user.subscriptions, { eager: true })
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
