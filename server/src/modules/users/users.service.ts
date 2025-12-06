import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getProfile(userId: string) {
    return {
      userId,
      name: '用戶名稱',
      email: 'user@example.com',
      gender: '男',
      bio: '我是一個有趣的人',
      avatar: 'https://example.com/avatar.jpg',
      verified: true,
      followers: 100,
      following: 50,
    };
  }

  updateProfile(userId: string, data: any) {
    return {
      message: '個人資料更新成功',
      data: {
        ...this.getProfile(userId),
        ...data,
      },
    };
  }

  getSettings(userId: string) {
    return {
      pushNotification: true,
      privacy: 'public',
      blockedUsers: [],
      language: 'zh-TW',
    };
  }

  updateSettings(userId: string, data: any) {
    return {
      message: '設定更新成功',
      data: {
        ...this.getSettings(userId),
        ...data,
      },
    };
  }

  followUser(userId: string, targetUserId: string) {
    return {
      message: '已追蹤',
      isFollowing: true,
    };
  }

  unfollowUser(userId: string, targetUserId: string) {
    return {
      message: '已取消追蹤',
      isFollowing: false,
    };
  }

  getFollowers(userId: string) {
    return {
      message: '粉絲列表',
      data: [
        {
          userId: '2',
          name: '粉絲1',
          avatar: 'https://example.com/avatar2.jpg',
          bio: '粉絲簽名',
        },
      ],
    };
  }

  getFollowing(userId: string) {
    return {
      message: '追蹤列表',
      data: [
        {
          userId: '3',
          name: '追蹤用戶',
          avatar: 'https://example.com/avatar3.jpg',
          bio: '追蹤用戶簽名',
        },
      ],
    };
  }
}
