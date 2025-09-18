import { Controller, Get } from '@nestjs/common';
import { SubadminServiceService } from './subadmin-service.service';

@Controller()
export class SubadminServiceController {
  constructor(private readonly subadminServiceService: SubadminServiceService) {}

  @Get()
  getHello(): string {
    return this.subadminServiceService.getHello();
  }
}
