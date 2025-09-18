import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtAuthService } from '../services/jwt.services';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtAuthService: JwtAuthService,
    private readonly httpService: HttpService, // <-- call user-service API
  ) {}

  async use(req: Request, res: Response, next: NextFunction) {
    if (!req.originalUrl.includes('private')) return next();

    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Unauthorized', status: 401 });
    if (!authHeader.startsWith('Bearer '))
      return res.status(403).json({ message: 'Invalid token', status: 403 });

    const token = authHeader.split(' ')[1];

    try {
      const decoded = await this.jwtAuthService.decodeJwt(token);
      if (!decoded || !decoded['id'])
        return res.status(401).json({ message: 'Invalid token payload' });

      // fetch user via HTTP call to user-service
      const { data: user } = await firstValueFrom(
        this.httpService.get(`${process.env.USER_SERVICE_URL}/users/${decoded['id']}`),
      );

      if (!user) return res.status(401).json({ message: 'User not found' });

      req['user'] = user; // attach user to request
    } catch (err) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    console.log(`Private route accessed: ${req.method} ${req.url}`);
    next();
  }
}
