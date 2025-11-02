"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.s3 = void 0;
exports.ensureBuckets = ensureBuckets;
exports.putObject = putObject;
exports.getObject = getObject;
const client_s3_1 = require("@aws-sdk/client-s3");
const ENDPOINT = process.env.S3_ENDPOINT || 'http://minio:9000';
const REGION = process.env.S3_REGION || 'us-east-1';
const ACCESS_KEY_ID = process.env.S3_ACCESS_KEY || 'minioadmin';
const SECRET_ACCESS_KEY = process.env.S3_SECRET_KEY || 'minioadmin';
exports.s3 = new client_s3_1.S3Client({
    region: REGION,
    forcePathStyle: true,
    endpoint: ENDPOINT,
    credentials: { accessKeyId: ACCESS_KEY_ID, secretAccessKey: SECRET_ACCESS_KEY },
});
async function ensureBuckets(_buckets) {
}
async function putObject(bucket, key, body) {
    await exports.s3.send(new client_s3_1.PutObjectCommand({ Bucket: bucket, Key: key, Body: body }));
}
async function getObject(bucket, key) {
    const res = await exports.s3.send(new client_s3_1.GetObjectCommand({ Bucket: bucket, Key: key }));
    return res.Body;
}
//# sourceMappingURL=s3.js.map