import { Response } from 'express';
import { AuthService } from './auth.service';
export declare class AuthController {
    private service;
    constructor(service: AuthService);
    register(dto: any, res: Response): Promise<{
        ok: boolean;
    }>;
    login(dto: any, res: Response): Promise<{
        ok: boolean;
    }>;
    verify(body: {
        userId: string;
        deviceId: string;
        code: string;
    }): Promise<{
        ok: boolean;
    }>;
}
