import { Repository } from 'typeorm';
import { FileEntity } from './entities/file.entity';
export declare class FilesService {
    private readonly repo;
    constructor(repo: Repository<FileEntity>);
    upload(userId: string, file: Buffer, filename: string): Promise<FileEntity>;
}
