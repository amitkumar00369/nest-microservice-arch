import { Module } from '@nestjs/common';
import { SubadminServiceController } from './subadmin-service.controller';
import { SubadminServiceService } from './subadmin-service.service';

@Module({
  imports: [],
  controllers: [SubadminServiceController],
  providers: [SubadminServiceService],
})
export class SubadminServiceModule {}
