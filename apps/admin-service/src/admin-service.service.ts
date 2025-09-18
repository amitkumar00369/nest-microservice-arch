import { JwtAuthService } from '@app/common/services/jwt.services';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'apps/entity/entities/user.entities';
import { CommonService } from 'libs/utils/common-password';
import { Repository } from 'typeorm';

@Injectable()
export class AdminServiceService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repo: Repository<UserEntity>,
    private readonly jwtAuth: JwtAuthService,
  ) {}
  async create(
    data: Partial<UserEntity>,
  ): Promise<{ success: boolean; message: string; user?: UserEntity }> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const existingUser = await this.repo.findOne({
      where: { email: data.email,userType: "admin" },
    });

    if (existingUser) {
      return { success: false, message: 'Admin already exists' }; // return response instead of throwing
    }

    // const hashed = await bcrypt.hash(data.password, 10);
    const hashed = await CommonService.createPassword(String(data.password));

    const user = this.repo.create({ ...data, password: hashed });
    const savedUser = await this.repo.save(user);

    return {
      success: true,
      message: 'Admin created successfully',
      user: savedUser,
    };
  }
  async login(email: string, password: string) {
      const user = await this.repo.findOne({ where: { email } });
      if (!user) throw new UnauthorizedException('Invalid credentials');
  
      // const match = await bcrypt.compare(password, user.password);
      const match = await CommonService.bcryptPassword(password, user.password)
      if (!match) throw new UnauthorizedException('Invalid credentials');
  
      // Use your custom JWT/Session service
      const session = await this.jwtAuth.createSession(user);
      return { accessToken: session.accessToken, user };
    }
}
