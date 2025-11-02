import { SignOptions } from 'jsonwebtoken';
export declare function signJwt<T extends object>(payload: T, options?: SignOptions): string;
export declare function verifyJwt<T>(token: string): T;
