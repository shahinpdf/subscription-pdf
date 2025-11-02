import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const port = Number(process.env.PORT) || 4000;

  // مهم: کانتینر باید روی همه شبکه‌ها لیسن کند
  await app.listen(port, '0.0.0.0');

  console.log(`✅ API running on http://localhost:${port}`);
}
bootstrap();
