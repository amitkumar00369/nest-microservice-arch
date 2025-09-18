import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { JwtAuthService } from '@app/common/services/jwt.services';
import { CommonService } from 'libs/utils/common-password';
import { UserEntity } from 'apps/entity/entities/user.entities';
// CommonService 
@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repo: Repository<UserEntity>,
    private readonly jwtAuth: JwtAuthService,
  ) {}

  /** Get all users */
  findAll(filter: Partial<UserEntity> = {}): Promise<UserEntity[]> {
  
    return this.repo.find({where: filter,order: {createdAt: "DESC"}});
  }

  async findOneByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.repo.findOne({ where: { email } });

    if (user) {
      throw new BadRequestException('User already exists');
    }

    return null; // No user found
  }
  async findOne(id){
    return this.repo.findOne({where: {id}})
  }
  /** Create a user with hashed password */
  async create(
    data: Partial<UserEntity>,
  ): Promise<{ success: boolean; message: string; user?: UserEntity }> {
    const existingUser = await this.repo.findOne({
      where: { email: data.email },
    });

    if (existingUser) {
      return { success: false, message: 'User already exists' }; // return response instead of throwing
    }

    // const hashed = await bcrypt.hash(data.password, 10);
    const hashed = await CommonService.createPassword(String(data.password));

    const user = this.repo.create({ ...data, password: hashed });
    const savedUser = await this.repo.save(user);

    return {
      success: true,
      message: 'User created successfully',
      user: savedUser,
    };
  }

  /** Validate email + password, then create session/JWT */
  async login(email: string, password: string) {
    const user = await this.repo.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    // const match = await bcrypt.compare(password, user.password);
    const match = await CommonService.bcryptPassword(password,user.password)
    if (!match) throw new UnauthorizedException('Invalid credentials');

    // Use your custom JWT/Session service
    const session = await this.jwtAuth.createSession(user);
    return { accessToken: session.accessToken, user };
  }
}
