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
exports.SubsController = void 0;
const common_1 = require("@nestjs/common");
const subs_service_1 = require("./subs.service");
let SubsController = class SubsController {
    constructor(service) {
        this.service = service;
    }
    async activate(userId, planId) {
        return this.service.activate(userId, planId);
    }
    async isActive(userId) {
        return { active: await this.service.isActive(userId) };
    }
    async remove(userId) {
        await this.service.remove(userId);
        return { ok: true };
    }
};
exports.SubsController = SubsController;
__decorate([
    (0, common_1.Post)(":userId/activate/:planId"),
    __param(0, (0, common_1.Param)("userId")),
    __param(1, (0, common_1.Param)("planId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SubsController.prototype, "activate", null);
__decorate([
    (0, common_1.Get)(":userId/is-active"),
    __param(0, (0, common_1.Param)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubsController.prototype, "isActive", null);
__decorate([
    (0, common_1.Delete)(":userId"),
    __param(0, (0, common_1.Param)("userId")),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SubsController.prototype, "remove", null);
exports.SubsController = SubsController = __decorate([
    (0, common_1.Controller)("subs"),
    __metadata("design:paramtypes", [subs_service_1.SubsService])
], SubsController);
//# sourceMappingURL=subs.controller.js.map