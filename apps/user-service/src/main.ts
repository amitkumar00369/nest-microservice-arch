import { NestFactory } from '@nestjs/core';
import { UserModule } from './user-service.module';

async function bootstrap() {
  const app = await NestFactory.create(UserModule);
  app.setGlobalPrefix('api/v1/user');
  await app.listen(3001);
  console.log(`🚀 User Service running at http://localhost:3001/api/v1/user`);
}
bootstrap();
