import { Body, Controller, Get, Post } from '@nestjs/common';
import { AdminServiceService } from './admin-service.service';


import { CreateAdminDto } from './dto/validation';
import { UserClientService } from './user-clients.service';
import { UserEntity } from 'apps/entity/entities/user.entities';


@Controller('')
export class AdminServiceController {
  constructor(private readonly adminServiceService: AdminServiceService,
    private readonly userClient: UserClientService,) {}
 @Post('/getall')
  async getAllUsers(@Body() payload: any): Promise<UserEntity[]> {

    return this.userClient.getAllUsers(payload)
  }
 
   @Post('/create')
   create(@Body() dto: CreateAdminDto): Promise<UserEntity> {
     // this.service.findOneByEmail(dto.email)
     dto['userType'] = "admin"
     return this.adminServiceService.create(dto);
   }
 
   @Post('/login')
   login(@Body() dto: CreateAdminDto): Promise<UserEntity> {
     return this.adminServiceService.login(dto.email, dto.password);
   }
}
