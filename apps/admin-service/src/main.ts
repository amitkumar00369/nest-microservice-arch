import { NestFactory } from '@nestjs/core';
import { AdminServiceModule } from './admin-service.module';

async function bootstrap() {
  const app = await NestFactory.create(AdminServiceModule);
   app.setGlobalPrefix('api/v1/admin');
   await app.listen(3002);
   console.log(`🚀 Admin Service running at http://localhost:3002/api/v1/admin`);
}
bootstrap();
