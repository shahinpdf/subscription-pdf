"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./entities/payment.entity");
let PaymentsService = class PaymentsService {
    constructor(repo) {
        this.repo = repo;
    }
    async requestPayment(userId, planId, amount) {
        const callback = process.env.ZARINPAL_CALLBACK_URL;
        const merchant = process.env.ZARINPAL_MERCHANT_ID;
        const sandbox = process.env.ZARINPAL_SANDBOX === 'true';
        const base = sandbox ? 'https://sandbox.zarinpal.com/pg' : 'https://www.zarinpal.com/pg';
        const { data } = await axios_1.default.post(`${base}/rest/WebGate/PaymentRequest.json`, {
            MerchantID: merchant,
            Amount: amount,
            CallbackURL: callback,
            Description: 'خرید اشتراک الگوها',
            Email: '',
            Mobile: ''
        });
        if (data.Status !== 100)
            throw new Error('PaymentRequest failed');
        await this.repo.save({ userId, planId, amount, authority: data.Authority, status: 'pending' });
        return { authority: data.Authority, startPayUrl: `${base}/StartPay/${data.Authority}` };
    }
    async verify(authority) {
        const merchant = process.env.ZARINPAL_MERCHANT_ID;
        const sandbox = process.env.ZARINPAL_SANDBOX === 'true';
        const base = sandbox ? 'https://sandbox.zarinpal.com/pg' : 'https://www.zarinpal.com/pg';
        const pay = await this.repo.findOne({ where: { authority } });
        if (!pay)
            throw new Error('Payment not found');
        const { data } = await axios_1.default.post(`${base}/rest/WebGate/PaymentVerification.json`, {
            MerchantID: merchant,
            Authority: authority,
            Amount: pay.amount,
        });
        if (data.Status === 100) {
            pay.status = 'paid';
            pay.refId = String(data.RefID);
        }
        else {
            pay.status = 'failed';
        }
        await this.repo.save(pay);
        return pay;
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map