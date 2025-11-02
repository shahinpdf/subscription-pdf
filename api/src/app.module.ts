import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users.entity';
import { UsersModule } from './users/users.module';
import { AppController } from './app.controller';

// مقادیر امن با پیش‌فرض (جلوی undefined را می‌گیرد)
const DB_HOST = process.env.DB_HOST ?? 'postgres';
const DB_PORT = parseInt(process.env.DB_PORT ?? '5432', 10);
const DB_USER = process.env.DB_USER ?? 'postgres';
const DB_PASSWORD = process.env.DB_PASSWORD ?? 'postgres';
const DB_NAME = process.env.DB_NAME ?? 'subscription_db';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: DB_HOST,
      port: DB_PORT,          // <== عددِ مطمئن
      username: DB_USER,
      password: DB_PASSWORD,
      database: DB_NAME,
      entities: [User],
      synchronize: true,      // فقط برای توسعه
    }),
    UsersModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
