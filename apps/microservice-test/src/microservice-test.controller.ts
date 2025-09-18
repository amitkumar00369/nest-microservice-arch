import { Controller, Get } from '@nestjs/common';
import { MicroserviceTestService } from './microservice-test.service';

@Controller()
export class MicroserviceTestController {
  constructor(private readonly microserviceTestService: MicroserviceTestService) {}

  @Get()
  getHello(): string {
    return this.microserviceTestService.getHello();
  }
}
