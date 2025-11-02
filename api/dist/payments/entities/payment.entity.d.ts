export declare class Payment {
    id: string;
    userId: string;
    planId: string;
    amount: number;
    authority: string;
    refId?: string;
    createdAt: Date;
    status: 'pending' | 'paid' | 'failed';
}
