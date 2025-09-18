import { Test, TestingModule } from '@nestjs/testing';
import { SubadminServiceController } from './subadmin-service.controller';
import { SubadminServiceService } from './subadmin-service.service';

describe('SubadminServiceController', () => {
  let subadminServiceController: SubadminServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [SubadminServiceController],
      providers: [SubadminServiceService],
    }).compile();

    subadminServiceController = app.get<SubadminServiceController>(SubadminServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(subadminServiceController.getHello()).toBe('Hello World!');
    });
  });
});
