"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.S3_TMP_BUCKET = exports.S3_BUCKET = exports.S3_SECRET_KEY = exports.S3_ACCESS_KEY = exports.S3_ENDPOINT = exports.DEFAULT_EXPIRES_IN = exports.JWT_SECRET = void 0;
exports.JWT_SECRET = process.env.JWT_SECRET || "supersecret_change_me";
exports.DEFAULT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
exports.S3_ENDPOINT = process.env.S3_ENDPOINT || "http://minio:9000";
exports.S3_ACCESS_KEY = process.env.MINIO_ROOT_USER || "minioadmin";
exports.S3_SECRET_KEY = process.env.MINIO_ROOT_PASSWORD || "minioadmin";
exports.S3_BUCKET = process.env.S3_BUCKET || "files";
exports.S3_TMP_BUCKET = process.env.S3_TMP_BUCKET || "tmp";
//# sourceMappingURL=consts.js.map