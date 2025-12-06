import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ description: '名稱', example: '張三' })
  @IsString()
  name: string;

  @ApiProperty({ description: '電子郵件', example: 'user@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: '密碼', example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: '性別',
    example: '男',
    enum: ['男', '女', '其他'],
  })
  @IsString()
  gender: string;

  @ApiProperty({ description: '出生日期', example: '1990-01-01' })
  @IsString()
  dateOfBirth: string;
}

export class LoginDto {
  @ApiProperty({
    description: '電子郵件或用戶名稱',
    example: 'user@example.com',
  })
  @IsString()
  username: string;

  @ApiProperty({ description: '密碼', example: 'password123' })
  @IsString()
  password: string;
}

export class AuthResponseDto {
  @ApiProperty({ description: '訪問令牌' })
  accessToken: string;

  @ApiProperty({ description: '用戶ID' })
  userId: string;

  @ApiProperty({ description: '用戶名稱' })
  name: string;

  @ApiProperty({ description: '電子郵件' })
  email: string;
}
