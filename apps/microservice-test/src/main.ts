import { NestFactory } from '@nestjs/core';
import { MicroserviceTestModule } from './microservice-test.module';

async function bootstrap() {
  const app = await NestFactory.create(MicroserviceTestModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
