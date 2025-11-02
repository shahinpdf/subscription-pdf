import { SubsService } from "./subs.service";
export declare class SubsController {
    private readonly service;
    constructor(service: SubsService);
    activate(userId: string, planId: string): Promise<import("./entities/subscription.entity").Subscription>;
    isActive(userId: string): Promise<{
        active: boolean;
    }>;
    remove(userId: string): Promise<{
        ok: boolean;
    }>;
}
