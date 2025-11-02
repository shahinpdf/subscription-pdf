import { Subscription } from "../../subs/entities/subscription.entity";
export declare class Plan {
    id: string;
    name: string;
    slug: string;
    durationDays: number;
    price: number;
    isActive: boolean;
    createdAt: Date;
    subscriptions: Subscription[];
}
