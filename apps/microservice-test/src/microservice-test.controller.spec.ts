import { Test, TestingModule } from '@nestjs/testing';
import { MicroserviceTestController } from './microservice-test.controller';
import { MicroserviceTestService } from './microservice-test.service';

describe('MicroserviceTestController', () => {
  let microserviceTestController: MicroserviceTestController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MicroserviceTestController],
      providers: [MicroserviceTestService],
    }).compile();

    microserviceTestController = app.get<MicroserviceTestController>(MicroserviceTestController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(microserviceTestController.getHello()).toBe('Hello World!');
    });
  });
});
