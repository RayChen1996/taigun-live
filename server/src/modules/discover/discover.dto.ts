import { ApiProperty } from '@nestjs/swagger';

export class LiveStreamDto {
  @ApiProperty({ description: '直播ID' })
  liveId: string;

  @ApiProperty({ description: '主播ID' })
  streamerId: string;

  @ApiProperty({ description: '主播名稱' })
  streamerName: string;

  @ApiProperty({ description: '標題' })
  title: string;

  @ApiProperty({ description: '描述' })
  description: string;

  @ApiProperty({ description: '封面圖片' })
  thumbnail: string;

  @ApiProperty({ description: '觀看人數' })
  viewers: number;

  @ApiProperty({ description: '開始時間' })
  startTime: string;

  @ApiProperty({ description: '直播URL' })
  streamUrl: string;
}

export class UserCardDto {
  @ApiProperty({ description: '用戶ID' })
  userId: string;

  @ApiProperty({ description: '名稱' })
  name: string;

  @ApiProperty({ description: '頭像' })
  avatar: string;

  @ApiProperty({ description: '個人簽名' })
  bio: string;

  @ApiProperty({ description: '性別' })
  gender: string;

  @ApiProperty({ description: '距離' })
  distance?: string;

  @ApiProperty({ description: '共同興趣' })
  commonInterests?: string[];

  @ApiProperty({ description: '驗證狀態' })
  verified: boolean;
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

export class DiscoverListDto {
  @ApiProperty({ description: '項目列表' })
  items: (LiveStreamDto | UserCardDto | PostDto)[];

  @ApiProperty({ description: '總數' })
  total: number;

  @ApiProperty({ description: '當前頁' })
  page: number;

  @ApiProperty({ description: '每頁數量' })
  limit: number;
}
