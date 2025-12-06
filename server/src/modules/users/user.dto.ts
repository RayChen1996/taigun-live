import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsEmail, IsOptional } from 'class-validator';

export class UserProfileDto {
  @ApiProperty({ description: '用戶ID' })
  userId: string;

  @ApiProperty({ description: '名稱' })
  name: string;

  @ApiProperty({ description: '電子郵件' })
  email: string;

  @ApiProperty({ description: '性別' })
  gender: string;

  @ApiProperty({ description: '個人簽名' })
  bio: string;

  @ApiProperty({ description: '頭像URL' })
  avatar: string;

  @ApiProperty({ description: '驗證狀態' })
  verified: boolean;

  @ApiProperty({ description: '粉絲數' })
  followers: number;

  @ApiProperty({ description: '追蹤數' })
  following: number;
}

export class UpdateProfileDto {
  @ApiPropertyOptional({ description: '名稱' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: '個人簽名' })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional({ description: '性別' })
  @IsOptional()
  @IsString()
  gender?: string;
}

export class UserSettingsDto {
  @ApiProperty({ description: '推送通知' })
  pushNotification: boolean;

  @ApiProperty({ description: '隱私設定' })
  privacy: string;

  @ApiProperty({ description: '黑名單用戶' })
  blockedUsers: string[];

  @ApiProperty({ description: '語言' })
  language: string;
}

export class UpdateSettingsDto {
  @ApiPropertyOptional({ description: '推送通知' })
  @IsOptional()
  pushNotification?: boolean;

  @ApiPropertyOptional({ description: '隱私設定' })
  @IsOptional()
  @IsString()
  privacy?: string;

  @ApiPropertyOptional({ description: '語言' })
  @IsOptional()
  @IsString()
  language?: string;
}

export class FollowResponseDto {
  @ApiProperty({ description: '訊息' })
  message: string;

  @ApiProperty({ description: '是否已追蹤' })
  isFollowing: boolean;
}
