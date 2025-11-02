import { Subscription } from '../../subs/entities/subscription.entity';
export declare class User {
    id: string;
    email: string;
    password: string;
    name?: string;
    trustedDevices?: string[];
    currentSessionId?: string;
    subscriptions: Subscription[];
}
