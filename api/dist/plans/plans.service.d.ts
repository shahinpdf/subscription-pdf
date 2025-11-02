import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity';
import { UpdatePlanDto } from './dto/update-plan.dto';
export declare class PlansService {
    private readonly repo;
    constructor(repo: Repository<Plan>);
    findOneOrFail(id: string): Promise<Plan>;
    update(id: string, dto: UpdatePlanDto): Promise<Plan>;
    remove(id: string): Promise<void>;
}
