import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuid } from 'uuid';
import { FileEntity } from './entities/file.entity';
import { putObject, ensureBuckets } from '../utils/s3';

const BUCKET = process.env.S3_BUCKET || 'appfiles';
const TMP_BUCKET = process.env.S3_TMP_BUCKET || 'tmp';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(FileEntity)
    private readonly repo: Repository<FileEntity>,
  ) {}

  async upload(userId: string, file: Buffer, filename: string) {
    await ensureBuckets([BUCKET, TMP_BUCKET]);
    const key = `${userId}/${uuid()}-${filename}`;
    await putObject(BUCKET, key, file);

    const entity = this.repo.create({
      user: { id: userId } as any, // DeepPartial رابطه
      key,
      title: filename,
      active: true,
    });

    return this.repo.save(entity);
  }
}
