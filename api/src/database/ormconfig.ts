import { DataSourceOptions } from 'typeorm';
import { User } from '../auth/entities/user.entity';
import { Plan } from '../plans/entities/plan.entity';
import { Subscription } from '../subs/entities/subscription.entity';
import { FileEntity } from '../files/entities/file.entity';
import { Payment } from '../payments/entities/payment.entity';

export const ormconfig: DataSourceOptions = {
  type: 'postgres',
  host: process.env.POSTGRES_HOST,
  port: Number(process.env.POSTGRES_PORT || 5432),
  database: process.env.POSTGRES_DB,
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  entities: [User, Plan, Subscription, FileEntity, Payment],
  synchronize: true, // فقط در توسعه — در پروDUCTION باید Migration جایگزین شود
};
