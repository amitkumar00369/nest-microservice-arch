import { Injectable } from '@nestjs/common';

@Injectable()
export class SubadminServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
