import { User } from '../../auth/entities/user.entity';
export declare class FileEntity {
    id: string;
    user: User;
    key: string;
    title: string;
    active: boolean;
    createdAt: Date;
}
