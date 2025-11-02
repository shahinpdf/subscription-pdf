import { Plan } from '../plans/plan.entity';
import { User } from '../auth/entities/user.entity';
export type SubscriptionStatus = 'active' | 'expired' | 'canceled';
export declare class Subscription {
    id: number;
    user: User;
    plan: Plan;
    status: SubscriptionStatus;
    createdAt: Date;
    validUntil: Date | null;
}
