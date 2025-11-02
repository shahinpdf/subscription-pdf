"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signJwt = signJwt;
exports.verifyJwt = verifyJwt;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const consts_1 = require("../config/consts");
function signJwt(payload, options) {
    const p = (payload !== null && payload !== void 0 ? payload : {});
    const secret = String(consts_1.JWT_SECRET);
    const opts = Object.assign(Object.assign({}, (options !== null && options !== void 0 ? options : {})), { algorithm: 'HS256' });
    return jsonwebtoken_1.default.sign(p, secret, opts);
}
function verifyJwt(token) {
    const secret = String(consts_1.JWT_SECRET);
    return jsonwebtoken_1.default.verify(token, secret);
}
//# sourceMappingURL=jwt.js.map