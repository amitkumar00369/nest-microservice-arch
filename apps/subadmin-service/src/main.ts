import { NestFactory } from '@nestjs/core';
import { SubadminServiceModule } from './subadmin-service.module';

async function bootstrap() {
  const app = await NestFactory.create(SubadminServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
