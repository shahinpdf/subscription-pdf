import { User } from '../../auth/entities/user.entity';
import { Plan } from '../../plans/entities/plan.entity';
export type SubscriptionStatus = 'active' | 'expired' | 'canceled';
export declare class Subscription {
    id: string;
    user: User;
    plan: Plan;
    status: SubscriptionStatus;
    createdAt: Date;
    validUntil: Date | null;
}
