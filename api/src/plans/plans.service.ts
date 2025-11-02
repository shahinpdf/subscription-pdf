// api/src/plans/plans.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity';
import { UpdatePlanDto } from './dto/update-plan.dto'; // اگر فایلی با این نام نداری، هر اسم DTO خودت را بگذار

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan) private readonly repo: Repository<Plan>,
  ) {}

  async findOneOrFail(id: string): Promise<Plan> {
    const plan = await this.repo.findOne({ where: { id } });
    if (!plan) throw new NotFoundException('Plan not found');
    return plan;
  }

  async update(id: string, dto: UpdatePlanDto): Promise<Plan> {
    await this.findOneOrFail(id);           // وجود دارد؟
    await this.repo.update({ id }, dto);    // به‌روزرسانی
    return this.findOneOrFail(id);          // همیشه Plan برگردان
  }

  async remove(id: string): Promise<void> {
    await this.repo.delete({ id });
  }
}
