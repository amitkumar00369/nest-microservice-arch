import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

/**
 * Factory function to build TypeORM options
 * It receives ConfigService from Nest
 */
export const getTypeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get<string>('DB_HOST', '127.0.0.1'),
  port: parseInt(configService.get<string>('DB_PORT', '3306'), 10),
  username: configService.get<string>('DB_USER', 'root'),
  password: configService.get<string>('DB_PASSWORD', ''),
  database: configService.get<string>('DB_NAME', 'test_db'),
  autoLoadEntities: true,
  synchronize: true, // ⚠️ disable in production
});


// import { TypeOrmModuleOptions } from '@nestjs/typeorm';
// import { ConfigService } from '@nestjs/config';

// /**
//  * Factory function to build TypeORM options.
//  * Receives ConfigService from Nest.
//  */
// export const getTypeOrmConfig = (
//   configService: ConfigService,
// ): TypeOrmModuleOptions => ({
//   type: 'mysql',
//   host: configService.get<string>('DB_HOST', '127.0.0.1'),
//   port: configService.get<number>('DB_PORT', 3306),
//   username: configService.get<string>('DB_USER', 'root'),
//   password: configService.get<string>('DB_PASSWORD', ''),
//   database: configService.get<string>('DB_NAME', 'test_db'),
//   autoLoadEntities: true,        // automatically load entities registered via forFeature()
//   synchronize: false,            // ✅ important: disable in production if DB already has tables
//   logging: ['error', 'warn'],    // or true for all logs
// });
