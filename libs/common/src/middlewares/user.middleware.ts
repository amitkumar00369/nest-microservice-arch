import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtAuthService } from '../services/jwt.services';
import { UserService } from 'apps/user-service/src/user-service.service';


@Injectable()
export class UserAuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtAuthService: JwtAuthService,
    private readonly userService: UserService,
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    // decode JWT
    if (!req.originalUrl.includes('private')) return next();

    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Unauthorized', status: 401 });
    if (!authHeader.startsWith('Bearer '))
      return res.status(403).json({ message: 'Invalid token', status: 403 });
    const token = req.headers.authorization?.split(' ')[1];
    const decoded = await this.jwtAuthService.decodeJwt(String(token));
    const user = await this.userService.findOne(decoded['id']);
    req['user'] = user;
    next();
  }
}
