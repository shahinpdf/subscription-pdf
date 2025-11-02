import jwt, { SignOptions } from 'jsonwebtoken';
import { JWT_SECRET } from '../config/consts';

export function signJwt<T extends object>(payload: T, options?: SignOptions): string {
  const p = (payload ?? {}) as object;
  const secret = String(JWT_SECRET);
  const opts: SignOptions = { ...(options ?? {}), algorithm: 'HS256' };
  return jwt.sign(p, secret, opts);
}

export function verifyJwt<T>(token: string): T {
  const secret = String(JWT_SECRET);
  return jwt.verify(token, secret) as T;
}
