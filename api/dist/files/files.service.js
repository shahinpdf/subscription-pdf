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
exports.FilesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const uuid_1 = require("uuid");
const file_entity_1 = require("./entities/file.entity");
const s3_1 = require("../utils/s3");
const BUCKET = process.env.S3_BUCKET || 'appfiles';
const TMP_BUCKET = process.env.S3_TMP_BUCKET || 'tmp';
let FilesService = class FilesService {
    constructor(repo) {
        this.repo = repo;
    }
    async upload(userId, file, filename) {
        await (0, s3_1.ensureBuckets)([BUCKET, TMP_BUCKET]);
        const key = `${userId}/${(0, uuid_1.v4)()}-${filename}`;
        await (0, s3_1.putObject)(BUCKET, key, file);
        const entity = this.repo.create({
            user: { id: userId },
            key,
            title: filename,
            active: true,
        });
        return this.repo.save(entity);
    }
};
exports.FilesService = FilesService;
exports.FilesService = FilesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(file_entity_1.FileEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], FilesService);
//# sourceMappingURL=files.service.js.map