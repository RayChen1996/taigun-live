import { ApiProperty } from '@nestjs/swagger';

export class MessageDto {
  @ApiProperty({ description: '訊息ID' })
  messageId: string;

  @ApiProperty({ description: '發送者ID' })
  senderId: string;

  @ApiProperty({ description: '接收者ID' })
  recipientId: string;

  @ApiProperty({ description: '內容' })
  content: string;

  @ApiProperty({ description: '發送時間' })
  timestamp: string;

  @ApiProperty({ description: '是否已讀' })
  read: boolean;

  @ApiProperty({ description: '訊息類型', enum: ['text', 'image', 'video'] })
  type: string;
}

export class ConversationDto {
  @ApiProperty({ description: '對話ID' })
  conversationId: string;

  @ApiProperty({ description: '其他用戶ID' })
  otherUserId: string;

  @ApiProperty({ description: '其他用戶名稱' })
  otherUserName: string;

  @ApiProperty({ description: '其他用戶頭像' })
  otherUserAvatar: string;

  @ApiProperty({ description: '最後訊息' })
  lastMessage: string;

  @ApiProperty({ description: '最後訊息時間' })
  lastMessageTime: string;

  @ApiProperty({ description: '未讀訊息數' })
  unreadCount: number;

  @ApiProperty({ description: '線上狀態' })
  online: boolean;
}

export class FriendDto {
  @ApiProperty({ description: '朋友ID' })
  friendId: string;

  @ApiProperty({ description: '名稱' })
  name: string;

  @ApiProperty({ description: '頭像' })
  avatar: string;

  @ApiProperty({ description: '狀態訊息' })
  statusMessage: string;

  @ApiProperty({ description: '線上狀態' })
  online: boolean;

  @ApiProperty({ description: '最後在線時間' })
  lastSeen: string;
}

export class SendMessageDto {
  @ApiProperty({ description: '接收者ID' })
  recipientId: string;

  @ApiProperty({ description: '內容' })
  content: string;

  @ApiProperty({
    description: '訊息類型',
    enum: ['text', 'image', 'video'],
    default: 'text',
  })
  type?: string;
}
