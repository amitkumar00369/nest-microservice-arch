import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { UserService } from './user-service.service';
import { UserController } from './user-service.controller';
import { getTypeOrmConfig } from '@app/configs/database.config';
import { JwtAuthService } from '@app/common/services/jwt.services';

import { UserEntity } from 'apps/entity/entities/user.entities';
import { SessionEntity } from 'apps/entity/entities/session.enitites';
import { UserAuthMiddleware } from '@app/common/middlewares/user.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: getTypeOrmConfig,
    }),
    TypeOrmModule.forFeature([UserEntity, SessionEntity]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'super_secret',
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  controllers: [UserController],
  providers: [UserService, JwtAuthService],  // <-- no AuthMiddleware here
  exports: [UserService, JwtAuthService],    // <-- makes them available to Admin
})
export class UserModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(UserAuthMiddleware)
      .forRoutes(UserController);
  }
}
