import 'multer';
import { FilesService } from './files.service';
export declare class FilesController {
    private readonly files;
    constructor(files: FilesService);
    upload(userId: string, file: Express.Multer.File): Promise<import("./entities/file.entity").FileEntity>;
}
