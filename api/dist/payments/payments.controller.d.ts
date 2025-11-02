import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private service;
    constructor(service: PaymentsService);
    request(user: any, body: {
        planId: string;
        amount: number;
    }): Promise<{
        authority: any;
        startPayUrl: string;
    }>;
    callback(Authority: string, Status: string): Promise<{
        ok: boolean;
        refId?: undefined;
    } | {
        ok: boolean;
        refId: string | undefined;
    }>;
}
