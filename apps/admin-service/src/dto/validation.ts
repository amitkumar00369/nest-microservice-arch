import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateAdminDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

}

export class UpdateAdminDto{
    @IsOptional()
    profileImage: string;

    @IsOptional()
    firstName: string;

    @IsOptional()
    lastName: string;
}
