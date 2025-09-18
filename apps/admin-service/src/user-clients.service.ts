import { Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { UserEntity } from 'apps/entity/entities/user.entities';
import { HttpService } from '@nestjs/axios';


@Injectable()
export class UserClientService {
  constructor(private readonly http: HttpService) {}

  async getAllUsers(payload: Partial<UserEntity> = {}): Promise<UserEntity[]> {

    const { data } = await firstValueFrom(
      this.http.post<UserEntity[]>('/getAll', payload),
    );
    return data;
  }
}
