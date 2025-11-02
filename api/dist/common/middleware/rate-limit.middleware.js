"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DownloadRateLimit = void 0;
const common_1 = require("@nestjs/common");
const WINDOW_MS = 10000;
const MAX_CALLS = 5;
const lastCalls = new Map();
let DownloadRateLimit = class DownloadRateLimit {
    use(req, res, next) {
        var _a;
        const key = (_a = req.ip) !== null && _a !== void 0 ? _a : 'unknown';
        const now = Date.now();
        const row = lastCalls.get(key);
        if (!row || now - row.ts > WINDOW_MS) {
            lastCalls.set(key, { count: 1, ts: now });
            return next();
        }
        if (row.count >= MAX_CALLS) {
            return res.status(429).json({ message: 'Too many requests' });
        }
        row.count += 1;
        next();
    }
};
exports.DownloadRateLimit = DownloadRateLimit;
exports.DownloadRateLimit = DownloadRateLimit = __decorate([
    (0, common_1.Injectable)()
], DownloadRateLimit);
//# sourceMappingURL=rate-limit.middleware.js.map