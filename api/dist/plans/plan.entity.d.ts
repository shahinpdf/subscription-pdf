import { Subscription } from '../subs/subscription.entity';
export declare class Plan {
    id: number;
    slug: string;
    title: string;
    durationDays: number;
    price: number;
    isActive: boolean;
    createdAt: Date;
    subscriptions: Subscription[];
}
