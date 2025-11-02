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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const subscription_entity_1 = require("./entities/subscription.entity");
let SubsService = class SubsService {
    constructor(repo) {
        this.repo = repo;
    }
    async isActive(userId) {
        const where = {
            status: 'active',
            user: { id: userId },
        };
        const sub = await this.repo.findOne({ where });
        return !!sub && !!sub.validUntil && sub.validUntil > new Date();
    }
    async activate(userId, planId, validUntil) {
        const sub = this.repo.create({
            user: { id: userId },
            plan: { id: planId },
            status: 'active',
            validUntil: validUntil !== null && validUntil !== void 0 ? validUntil : null,
        });
        return this.repo.save(sub);
    }
    async remove(userId) {
        const list = await this.repo.find({
            where: { user: { id: userId } },
        });
        await this.repo.remove(list);
        return { removed: list.length };
    }
};
exports.SubsService = SubsService;
exports.SubsService = SubsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(subscription_entity_1.Subscription)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SubsService);
//# sourceMappingURL=subs.service.js.map