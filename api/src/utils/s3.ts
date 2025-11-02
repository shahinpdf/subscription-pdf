import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

const ENDPOINT = process.env.S3_ENDPOINT || 'http://minio:9000';
const REGION = process.env.S3_REGION || 'us-east-1';
const ACCESS_KEY_ID = process.env.S3_ACCESS_KEY || 'minioadmin';
const SECRET_ACCESS_KEY = process.env.S3_SECRET_KEY || 'minioadmin';

export const s3 = new S3Client({
  region: REGION,
  forcePathStyle: true,
  endpoint: ENDPOINT,
  credentials: { accessKeyId: ACCESS_KEY_ID, secretAccessKey: SECRET_ACCESS_KEY },
});

export async function ensureBuckets(_buckets: string[]): Promise<void> {
  // در صورت نیاز، ساخت باکت را اضافه کن.
}

export async function putObject(bucket: string, key: string, body: Uint8Array | Buffer) {
  await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body }));
}

export async function getObject(bucket: string, key: string) {
  const res = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  return res.Body;
}
