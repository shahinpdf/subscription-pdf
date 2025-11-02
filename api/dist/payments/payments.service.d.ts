import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
export declare class PaymentsService {
    private repo;
    constructor(repo: Repository<Payment>);
    requestPayment(userId: string, planId: string, amount: number): Promise<{
        authority: any;
        startPayUrl: string;
    }>;
    verify(authority: string): Promise<Payment>;
}
