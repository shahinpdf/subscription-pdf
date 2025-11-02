import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class AuthService {
    private users;
    private transporter;
    constructor(users: Repository<User>);
    register({ name, email, password, deviceId }: any): Promise<{
        token: string;
    }>;
    login({ email, password, deviceId }: any): Promise<{
        token: string;
    }>;
    verifyDevice(userId: string, deviceId: string, code: string): Promise<{
        ok: boolean;
    }>;
    private issue;
}
