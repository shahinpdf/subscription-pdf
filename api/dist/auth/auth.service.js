"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./entities/user.entity");
const bcrypt_1 = require("../utils/bcrypt");
const jwt_1 = require("../utils/jwt");
const redis_1 = require("../utils/redis");
const nodemailer = __importStar(require("nodemailer"));
let AuthService = class AuthService {
    constructor(users) {
        this.users = users;
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: false,
            auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });
    }
    async register({ name, email, password, deviceId }) {
        const exists = await this.users.findOne({ where: { email } });
        if (exists)
            throw new common_1.BadRequestException('ایمیل قبلاً ثبت شده است');
        const user = await this.users.save({
            name,
            email,
            password: await (0, bcrypt_1.hash)(password),
            trustedDevices: deviceId ? [deviceId] : [],
        });
        return this.issue(user, deviceId);
    }
    async login({ email, password, deviceId }) {
        const user = await this.users.findOne({ where: { email } });
        if (!user)
            throw new common_1.UnauthorizedException('کاربر یافت نشد');
        const ok = await (0, bcrypt_1.compare)(password, user.password);
        if (!ok)
            throw new common_1.UnauthorizedException('رمز اشتباه است');
        if (deviceId) {
            const list = (user.trustedDevices || []).filter(Boolean);
            if (!list.includes(deviceId)) {
                if (list.length >= 2) {
                    const token = Math.random().toString(36).slice(2, 8).toUpperCase();
                    await redis_1.redis.set(`device:verify:${user.id}:${deviceId}`, token, 'EX', 10 * 60);
                    await this.transporter.sendMail({
                        from: process.env.SMTP_FROM,
                        to: user.email,
                        subject: 'تأیید دستگاه جدید',
                        text: `کد تأیید دستگاه: ${token}`,
                    });
                    throw new common_1.UnauthorizedException('برای ورود با دستگاه جدید کد ایمیل لازم است');
                }
                else {
                    user.trustedDevices = [...list, deviceId];
                    await this.users.save(user);
                }
            }
        }
        return this.issue(user, deviceId);
    }
    async verifyDevice(userId, deviceId, code) {
        const saved = await redis_1.redis.get(`device:verify:${userId}:${deviceId}`);
        if (saved !== code)
            throw new common_1.UnauthorizedException('کد نامعتبر است');
        const user = await this.users.findOneByOrFail({ id: userId });
        user.trustedDevices = [...(user.trustedDevices || []), deviceId];
        await this.users.save(user);
        await redis_1.redis.del(`device:verify:${userId}:${deviceId}`);
        return { ok: true };
    }
    async issue(user, deviceId) {
        const sid = Math.random().toString(36).slice(2);
        user.currentSessionId = sid;
        await this.users.save(user);
        await redis_1.redis.set(`session:${user.id}`, sid, 'EX', 60 * 60 * 24 * 7);
        const token = (0, jwt_1.signJwt)({ sub: user.id, email: user.email, name: user.name, sid, deviceId });
        return { token };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], AuthService);
//# sourceMappingURL=auth.service.js.map