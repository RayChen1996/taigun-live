import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ description: '內容' })
  content: string;

  @ApiProperty({ description: '圖片URL列表', isArray: true })
  images?: string[];

  @ApiProperty({ description: '視頻URL' })
  videoUrl?: string;

  @ApiProperty({
    description: '分類',
    enum: ['travel', 'food', 'fashion', 'other'],
  })
  category?: string;
}

export class PostDto {
  @ApiProperty({ description: '貼文ID' })
  postId: string;

  @ApiProperty({ description: '作者ID' })
  authorId: string;

  @ApiProperty({ description: '作者名稱' })
  authorName: string;

  @ApiProperty({ description: '作者頭像' })
  authorAvatar: string;

  @ApiProperty({ description: '內容' })
  content: string;

  @ApiProperty({ description: '圖片' })
  images: string[];

  @ApiProperty({ description: '視頻URL' })
  videoUrl?: string;

  @ApiProperty({ description: '分類' })
  category: string;

  @ApiProperty({ description: '點讚數' })
  likes: number;

  @ApiProperty({ description: '留言數' })
  comments: number;

  @ApiProperty({ description: '分享數' })
  shares: number;

  @ApiProperty({ description: '發佈時間' })
  createdAt: string;

  @ApiProperty({ description: '是否已點讚' })
  liked: boolean;
}

export class CommentDto {
  @ApiProperty({ description: '留言ID' })
  commentId: string;

  @ApiProperty({ description: '留言者ID' })
  authorId: string;

  @ApiProperty({ description: '留言者名稱' })
  authorName: string;

  @ApiProperty({ description: '留言者頭像' })
  authorAvatar: string;

  @ApiProperty({ description: '內容' })
  content: string;

  @ApiProperty({ description: '點讚數' })
  likes: number;

  @ApiProperty({ description: '發佈時間' })
  createdAt: string;
}

export class CreateCommentDto {
  @ApiProperty({ description: '留言內容' })
  content: string;
}
