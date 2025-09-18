import {
  Module,
  MiddlewareConsumer,
} from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { getTypeOrmConfig } from '@app/configs/database.config';
import { AuthMiddleware } from '@app/common/middlewares/auth.middleware';

import { AdminServiceController } from './admin-service.controller';
import { AdminServiceService } from './admin-service.service';

// ✅ import the whole UserModule (not the service directly)

import { UserEntity } from 'apps/entity/entities/user.entities';
import { SessionEntity } from 'apps/entity/entities/session.enitites';
import { UserClientService } from './user-clients.service';
import { HttpModule } from '@nestjs/axios';
import { JwtAuthService } from '@app/common/services/jwt.services';
import { CategoryEntity } from 'apps/entity/entities/category.entity';

// ✅ import entities (from shared lib or user-service)


@Module({
  imports: [
    HttpModule.register({
      baseURL: process.env.USER_SERVICE_URL || 'http://localhost:3001/api/v1/user',
      timeout: 5000,
    }),
    // 1) bring in UserModule so you can inject UserService / JwtAuthService

    // 2) global config
    ConfigModule.forRoot({ isGlobal: true }),

    // 3) database connection
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: getTypeOrmConfig,
    }),

    // 4) entities for this module
    TypeOrmModule.forFeature([UserEntity, SessionEntity,CategoryEntity]),

    // 5) JWT
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET') || 'super_secret',
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  controllers: [AdminServiceController],
  providers: [AdminServiceService, UserClientService,JwtAuthService],
})
export class AdminServiceModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes(AdminServiceController);
  }
}
