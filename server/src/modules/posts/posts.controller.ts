import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Headers,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PostsService } from './posts.service';
import {
  PostDto,
  CreatePostDto,
  CommentDto,
  CreateCommentDto,
} from './posts.dto';

@ApiTags('貼文')
@ApiBearerAuth()
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Get()
  @ApiOperation({ summary: '獲取貼文列表' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiResponse({
    status: 200,
    description: '成功獲取貼文列表',
    type: [PostDto],
  })
  getPosts(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.postsService.getPosts(
      page ? parseInt(page) : 1,
      limit ? parseInt(limit) : 10,
    );
  }

  @Post()
  @ApiOperation({ summary: '發佈新貼文' })
  @ApiResponse({
    status: 201,
    description: '貼文發佈成功',
    type: PostDto,
  })
  createPost(
    @Headers('x-user-id') userId: string,
    @Body() createPostDto: CreatePostDto,
  ) {
    return this.postsService.createPost(userId, createPostDto);
  }

  @Get(':postId')
  @ApiOperation({ summary: '獲取貼文詳情' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '成功獲取貼文詳情',
    type: PostDto,
  })
  getPostDetail(@Param('postId') postId: string) {
    return this.postsService.getPostDetail(postId);
  }

  @Put(':postId')
  @ApiOperation({ summary: '編輯貼文' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '貼文編輯成功',
  })
  updatePost(
    @Param('postId') postId: string,
    @Body() updatePostDto: CreatePostDto,
  ) {
    return this.postsService.updatePost(postId, updatePostDto);
  }

  @Delete(':postId')
  @ApiOperation({ summary: '刪除貼文' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '貼文刪除成功',
  })
  deletePost(@Param('postId') postId: string) {
    return this.postsService.deletePost(postId);
  }

  @Post(':postId/like')
  @ApiOperation({ summary: '點讚貼文' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '成功點讚',
  })
  likePost(@Param('postId') postId: string) {
    return this.postsService.likePost(postId);
  }

  @Delete(':postId/like')
  @ApiOperation({ summary: '取消點讚' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 200,
    description: '成功取消點讚',
  })
  unlikePost(@Param('postId') postId: string) {
    return this.postsService.unlikePost(postId);
  }

  @Get(':postId/comments')
  @ApiOperation({ summary: '獲取貼文留言' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiResponse({
    status: 200,
    description: '成功獲取留言列表',
    type: [CommentDto],
  })
  getComments(@Param('postId') postId: string, @Query('page') page?: string) {
    return this.postsService.getComments(postId, page ? parseInt(page) : 1);
  }

  @Post(':postId/comments')
  @ApiOperation({ summary: '新增留言' })
  @ApiParam({ name: 'postId', description: '貼文ID' })
  @ApiResponse({
    status: 201,
    description: '留言成功',
    type: CommentDto,
  })
  addComment(
    @Param('postId') postId: string,
    @Headers('x-user-id') userId: string,
    @Body() createCommentDto: CreateCommentDto,
  ) {
    return this.postsService.addComment(postId, userId, createCommentDto);
  }
}
