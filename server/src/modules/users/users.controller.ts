import {
  Controller,
  Get,
  Put,
  Post,
  Delete,
  Param,
  Body,
  Headers,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { UsersService } from './users.service';
import {
  UserProfileDto,
  UpdateProfileDto,
  UserSettingsDto,
  UpdateSettingsDto,
  FollowResponseDto,
} from './user.dto';

@ApiTags('用戶')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile/:userId')
  @ApiOperation({ summary: '獲取用戶個人資料' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功獲取個人資料',
    type: UserProfileDto,
  })
  getProfile(@Param('userId') userId: string) {
    return this.usersService.getProfile(userId);
  }

  @Put('profile/:userId')
  @ApiOperation({ summary: '更新用戶個人資料' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '個人資料更新成功',
  })
  updateProfile(
    @Param('userId') userId: string,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.usersService.updateProfile(userId, updateProfileDto);
  }

  @Get('settings/:userId')
  @ApiOperation({ summary: '獲取用戶設定' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功獲取設定',
    type: UserSettingsDto,
  })
  getSettings(@Param('userId') userId: string) {
    return this.usersService.getSettings(userId);
  }

  @Put('settings/:userId')
  @ApiOperation({ summary: '更新用戶設定' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '設定更新成功',
  })
  updateSettings(
    @Param('userId') userId: string,
    @Body() updateSettingsDto: UpdateSettingsDto,
  ) {
    return this.usersService.updateSettings(userId, updateSettingsDto);
  }

  @Post('follow/:targetUserId')
  @ApiOperation({ summary: '追蹤用戶' })
  @ApiParam({ name: 'targetUserId', description: '目標用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功追蹤',
    type: FollowResponseDto,
  })
  followUser(
    @Headers('x-user-id') userId: string,
    @Param('targetUserId') targetUserId: string,
  ) {
    return this.usersService.followUser(userId, targetUserId);
  }

  @Delete('follow/:targetUserId')
  @ApiOperation({ summary: '取消追蹤用戶' })
  @ApiParam({ name: 'targetUserId', description: '目標用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功取消追蹤',
    type: FollowResponseDto,
  })
  unfollowUser(
    @Headers('x-user-id') userId: string,
    @Param('targetUserId') targetUserId: string,
  ) {
    return this.usersService.unfollowUser(userId, targetUserId);
  }

  @Get('followers/:userId')
  @ApiOperation({ summary: '獲取用戶粉絲列表' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功獲取粉絲列表',
  })
  getFollowers(@Param('userId') userId: string) {
    return this.usersService.getFollowers(userId);
  }

  @Get('following/:userId')
  @ApiOperation({ summary: '獲取用戶追蹤列表' })
  @ApiParam({ name: 'userId', description: '用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功獲取追蹤列表',
  })
  getFollowing(@Param('userId') userId: string) {
    return this.usersService.getFollowing(userId);
  }
}
