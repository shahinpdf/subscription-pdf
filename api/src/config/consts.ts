export const JWT_SECRET = process.env.JWT_SECRET || "supersecret_change_me";
export const DEFAULT_EXPIRES_IN: string | number = process.env.JWT_EXPIRES_IN || "7d";

export const S3_ENDPOINT = process.env.S3_ENDPOINT || "http://minio:9000";
export const S3_ACCESS_KEY = process.env.MINIO_ROOT_USER || "minioadmin";
export const S3_SECRET_KEY = process.env.MINIO_ROOT_PASSWORD || "minioadmin";
export const S3_BUCKET = process.env.S3_BUCKET || "files";
export const S3_TMP_BUCKET = process.env.S3_TMP_BUCKET || "tmp";
