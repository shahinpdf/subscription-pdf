"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const subscription_entity_1 = require("./entities/subscription.entity");
const plan_entity_1 = require("../plans/entities/plan.entity");
const user_entity_1 = require("../auth/entities/user.entity");
const subs_service_1 = require("./subs.service");
const subs_controller_1 = require("./subs.controller");
let SubsModule = class SubsModule {
};
exports.SubsModule = SubsModule;
exports.SubsModule = SubsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([subscription_entity_1.Subscription, plan_entity_1.Plan, user_entity_1.User])],
        providers: [subs_service_1.SubsService],
        controllers: [subs_controller_1.SubsController],
        exports: [subs_service_1.SubsService],
    })
], SubsModule);
//# sourceMappingURL=subs.module.js.map