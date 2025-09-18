import { Injectable } from '@nestjs/common';

@Injectable()
export class MicroserviceTestService {
  getHello(): string {
    return 'Hello World!';
  }
}
