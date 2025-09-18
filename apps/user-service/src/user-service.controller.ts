import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user-service.service';

import { CreateUserDto } from './dto/create_user.dto';
import { LoginDto } from './dto/login_user.dto';
import { enumType } from 'libs/utils/enum';
import { UserEntity } from 'apps/entity/entities/user.entities';



@Controller('')
export class UserController {
  constructor(private readonly service: UserService) {}

  @Post('/getall')
  findAll(@Body() filter: Partial<UserEntity> = {}): Promise<UserEntity[]> {
  

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.service.findAll(filter);
  }
  

  @Post('/create')
  create(@Body() dto: CreateUserDto): Promise<UserEntity> {
    // this.service.findOneByEmail(dto.email)
    dto['userType'] = enumType.userType.user
    return this.service.create(dto);
  }

  @Post('/login')
  login(@Body() dto: LoginDto) {
    return this.service.login(dto.email, dto.password);
  }
}
