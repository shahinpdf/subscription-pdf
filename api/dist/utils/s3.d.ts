import { S3Client } from '@aws-sdk/client-s3';
export declare const s3: S3Client;
export declare function ensureBuckets(_buckets: string[]): Promise<void>;
export declare function putObject(bucket: string, key: string, body: Uint8Array | Buffer): Promise<void>;
export declare function getObject(bucket: string, key: string): Promise<import("@smithy/types").StreamingBlobPayloadOutputTypes | undefined>;
