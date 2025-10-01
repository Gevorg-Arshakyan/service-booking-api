import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ILogin } from '../../contracts/auth';

export class LoginDto implements ILogin {
  @ApiProperty({ example: 'admin@demo.co' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'password', minLength: 6 })
  @IsString()
  @MinLength(6)
  password!: string;
}
