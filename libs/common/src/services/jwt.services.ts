import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';


import { SessionEntity } from 'apps/entity/entities/session.enitites';
import { UserEntity } from 'apps/entity/entities/user.entities';


@Injectable()
export class JwtAuthService {
  constructor(
    private readonly jwt: JwtService,
    @InjectRepository(SessionEntity)
    private readonly sessionRepo: Repository<SessionEntity>,
  ) {}

  /** Sign and return a new access token */
  async createJwt(user: UserEntity): Promise<string> {
    const payload = { sub: user.id, email: user.email };
    return this.jwt.sign(payload);
  }

  /** Verify / decode token */
  async decodeJwt(token: string) {
    return this.jwt.verify(token);
  }

  /** Create a session row in DB */
  async createSession(user: UserEntity, deviceInfo?: any): Promise<SessionEntity> {
    const session = this.sessionRepo.create({
      userId: user.id,
      accessToken: await this.createJwt(user),
      userType: user.userType,
      deviceToken: deviceInfo?.token,
      deviceId: deviceInfo?.id,
      deviceName: deviceInfo?.name,
    });
    return this.sessionRepo.save(session);
  }

  /** Update token or device info for an existing session */
  async updateSession(sessionId: string, data: Partial<SessionEntity>) {
    await this.sessionRepo.update(sessionId, data);
    return this.sessionRepo.findOne({ where: { id: sessionId } });
  }

  /** Fetch all sessions for a user */
  async getAllSessions(userId: string) {
    return this.sessionRepo.find({ where: { userId } });
  }
}
