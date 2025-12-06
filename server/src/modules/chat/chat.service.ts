import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatService {
  getConversations(_userId: string) {
    return {
      message: '成功獲取對話列表',
      data: [
        {
          conversationId: '1',
          otherUserId: '2',
          otherUserName: '朋友名稱',
          otherUserAvatar: 'https://example.com/avatar.jpg',
          lastMessage: '最後一條訊息',
          lastMessageTime: new Date().toISOString(),
          unreadCount: 2,
          online: true,
        },
      ],
    };
  }

  getMessages(conversationId: string, page: number = 1) {
    return {
      message: '成功獲取訊息列表',
      data: {
        messages: [
          {
            messageId: '1',
            senderId: '1',
            recipientId: '2',
            content: '你好',
            timestamp: new Date().toISOString(),
            read: true,
            type: 'text',
          },
        ],
        total: 20,
        page,
        limit: 10,
      },
    };
  }

  sendMessage(_userId: string, data: any) {
    return {
      message: '訊息發送成功',
      data: {
        messageId: '2',
        senderId: _userId,
        recipientId: data?.recipientId || '',
        content: data?.content || '',
        timestamp: new Date().toISOString(),
        read: false,
        type: data?.type || 'text',
      },
    };
  }

  markAsRead(conversationId: string) {
    return {
      message: '標記為已讀成功',
      data: {
        conversationId,
      },
    };
  }

  getFriendsList(_userId: string) {
    return {
      message: '成功獲取好友列表',
      data: [
        {
          friendId: '2',
          name: '好友名稱',
          avatar: 'https://example.com/avatar.jpg',
          statusMessage: '我在線上',
          online: true,
          lastSeen: new Date().toISOString(),
        },
      ],
    };
  }

  blockUser(_userId: string, _blockUserId: string) {
    return {
      message: '已封鎖用戶',
      data: {
        blocked: true,
      },
    };
  }

  unblockUser(_userId: string, _blockUserId: string) {
    return {
      message: '已解除封鎖',
      data: {
        blocked: false,
      },
    };
  }
}
