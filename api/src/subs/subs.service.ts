import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class SubsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly repo: Repository<Subscription>,
  ) {}

  async isActive(userId: string): Promise<boolean> {
    const where: FindOptionsWhere<Subscription> = {
      status: 'active',
      // TypeORM v0.3: فیلتر روی relation با id
      user: { id: userId } as any,
    };
    const sub = await this.repo.findOne({ where });
    return !!sub && !!sub.validUntil && sub.validUntil > new Date();
  }

  async activate(userId: string, planId: string, validUntil?: Date) {
    const sub = this.repo.create({
      user: { id: userId } as any,
      plan: { id: planId } as any,
      status: 'active',
      validUntil: validUntil ?? null,
    });
    return this.repo.save(sub);
  }

  async remove(userId: string) {
    const list = await this.repo.find({
      where: { user: { id: userId } as any },
    });
    await this.repo.remove(list);
    return { removed: list.length };
  }
}
