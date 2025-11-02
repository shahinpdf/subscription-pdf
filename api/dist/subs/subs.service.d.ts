import { Repository } from 'typeorm';
import { Subscription } from './entities/subscription.entity';
export declare class SubsService {
    private readonly repo;
    constructor(repo: Repository<Subscription>);
    isActive(userId: string): Promise<boolean>;
    activate(userId: string, planId: string, validUntil?: Date): Promise<Subscription>;
    remove(userId: string): Promise<{
        removed: number;
    }>;
}
