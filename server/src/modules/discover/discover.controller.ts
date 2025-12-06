import { Controller, Get, Post, Delete, Query, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';
import { DiscoverService } from './discover.service';
import { DiscoverListDto } from './discover.dto';

@ApiTags('探索')
@ApiBearerAuth()
@Controller('discover')
export class DiscoverController {
  constructor(private readonly discoverService: DiscoverService) {}

  @Get('live-streams')
  @ApiOperation({ summary: '獲取直播列表' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({
    status: 200,
    description: '成功獲取直播列表',
    type: DiscoverListDto,
  })
  getLiveStreams(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.discoverService.getLiveStreams(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  @Get('nearby')
  @ApiOperation({ summary: '獲取附近用戶' })
  @ApiQuery({ name: 'latitude', required: true, example: 25.033 })
  @ApiQuery({ name: 'longitude', required: true, example: 121.5654 })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiResponse({
    status: 200,
    description: '成功獲取附近用戶',
    type: DiscoverListDto,
  })
  getNearbyUsers(
    @Query('latitude') latitude: string,
    @Query('longitude') longitude: string,
    @Query('page') page?: string,
  ) {
    return this.discoverService.getNearbyUsers(
      parseFloat(latitude),
      parseFloat(longitude),
      page ? parseInt(page) : 1,
    );
  }

  @Get('forum')
  @ApiOperation({ summary: '獲取論壇貼文' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({
    status: 200,
    description: '成功獲取論壇貼文',
    type: DiscoverListDto,
  })
  getForumPosts(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.discoverService.getForumPosts(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  @Get('recommended')
  @ApiOperation({ summary: '獲取推薦用戶' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({
    status: 200,
    description: '成功獲取推薦用戶',
    type: DiscoverListDto,
  })
  getRecommendedUsers(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.discoverService.getRecommendedUsers(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  @Post('forum/:postId/like')
  @ApiOperation({ summary: '點讚論壇貼文' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '成功點讚',
  })
  likeForum(@Param('postId') postId: string) {
    return this.discoverService.likeForum(postId);
  }

  @Delete('forum/:postId/like')
  @ApiOperation({ summary: '取消點讚論壇貼文' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '成功取消點讚',
  })
  unlikeForum(@Param('postId') postId: string) {
    return this.discoverService.unlikeForum(postId);
  }
}
