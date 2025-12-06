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
import { ChatService } from './chat.service';
import {
  ConversationDto,
  MessageDto,
  FriendDto,
  SendMessageDto,
} from './chat.dto';

@ApiTags('聊天')
@ApiBearerAuth()
@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('conversations')
  @ApiOperation({ summary: '獲取對話列表' })
  @ApiResponse({
    status: 200,
    description: '成功獲取對話列表',
    type: [ConversationDto],
  })
  getConversations(@Headers('x-user-id') userId: string) {
    return this.chatService.getConversations(userId);
  }

  @Get('messages/:conversationId')
  @ApiOperation({ summary: '獲取對話訊息' })
  @ApiParam({ name: 'conversationId', description: '對話ID' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiResponse({
    status: 200,
    description: '成功獲取訊息',
    type: [MessageDto],
  })
  getMessages(
    @Param('conversationId') conversationId: string,
    @Query('page') page?: string,
  ) {
    return this.chatService.getMessages(
      conversationId,
      page ? parseInt(page) : 1,
    );
  }

  @Post('send')
  @ApiOperation({ summary: '發送訊息' })
  @ApiResponse({
    status: 201,
    description: '訊息發送成功',
    type: MessageDto,
  })
  sendMessage(
    @Headers('x-user-id') userId: string,
    @Body() sendMessageDto: SendMessageDto,
  ) {
    return this.chatService.sendMessage(userId, sendMessageDto);
  }

  @Put('conversations/:conversationId/read')
  @ApiOperation({ summary: '標記對話為已讀' })
  @ApiParam({ name: 'conversationId', description: '對話ID' })
  @ApiResponse({
    status: 200,
    description: '成功標記為已讀',
  })
  markAsRead(@Param('conversationId') conversationId: string) {
    return this.chatService.markAsRead(conversationId);
  }

  @Get('friends')
  @ApiOperation({ summary: '獲取好友列表' })
  @ApiResponse({
    status: 200,
    description: '成功獲取好友列表',
    type: [FriendDto],
  })
  getFriendsList(@Headers('x-user-id') userId: string) {
    return this.chatService.getFriendsList(userId);
  }

  @Post('block/:blockUserId')
  @ApiOperation({ summary: '封鎖用戶' })
  @ApiParam({ name: 'blockUserId', description: '要封鎖的用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功封鎖用戶',
  })
  blockUser(
    @Headers('x-user-id') userId: string,
    @Param('blockUserId') blockUserId: string,
  ) {
    return this.chatService.blockUser(userId, blockUserId);
  }

  @Delete('block/:blockUserId')
  @ApiOperation({ summary: '解除封鎖用戶' })
  @ApiParam({ name: 'blockUserId', description: '要解除封鎖的用戶ID' })
  @ApiResponse({
    status: 200,
    description: '成功解除封鎖',
  })
  unblockUser(
    @Headers('x-user-id') userId: string,
    @Param('blockUserId') blockUserId: string,
  ) {
    return this.chatService.unblockUser(userId, blockUserId);
  }
}
