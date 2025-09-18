import { Module } from '@nestjs/common';
import { MicroserviceTestController } from './microservice-test.controller';
import { MicroserviceTestService } from './microservice-test.service';

@Module({
  imports: [],
  controllers: [MicroserviceTestController],
  providers: [MicroserviceTestService],
})
export class MicroserviceTestModule {}
