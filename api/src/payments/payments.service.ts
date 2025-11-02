import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentsService {
  constructor(@InjectRepository(Payment) private repo: Repository<Payment>) {}

  async requestPayment(userId: string, planId: string, amount: number) {
    const callback = process.env.ZARINPAL_CALLBACK_URL!;
    const merchant = process.env.ZARINPAL_MERCHANT_ID!;
    const sandbox = process.env.ZARINPAL_SANDBOX === 'true';
    const base = sandbox ? 'https://sandbox.zarinpal.com/pg' : 'https://www.zarinpal.com/pg';

    const { data } = await axios.post(`${base}/rest/WebGate/PaymentRequest.json`, {
      MerchantID: merchant,
      Amount: amount,
      CallbackURL: callback,
      Description: 'خرید اشتراک الگوها',
      Email: '',
      Mobile: ''
    });

    if (data.Status !== 100) throw new Error('PaymentRequest failed');

    await this.repo.save({ userId, planId, amount, authority: data.Authority, status: 'pending' });
    return { authority: data.Authority, startPayUrl: `${base}/StartPay/${data.Authority}` };
  }

  async verify(authority: string) {
    const merchant = process.env.ZARINPAL_MERCHANT_ID!;
    const sandbox = process.env.ZARINPAL_SANDBOX === 'true';
    const base = sandbox ? 'https://sandbox.zarinpal.com/pg' : 'https://www.zarinpal.com/pg';

    const pay = await this.repo.findOne({ where: { authority } });
    if (!pay) throw new Error('Payment not found');

    const { data } = await axios.post(`${base}/rest/WebGate/PaymentVerification.json`, {
      MerchantID: merchant,
      Authority: authority,
      Amount: pay.amount,
    });

    if (data.Status === 100) {
      pay.status = 'paid';
      pay.refId = String(data.RefID);
    } else {
      pay.status = 'failed';
    }
    await this.repo.save(pay);
    return pay;
  }
}
