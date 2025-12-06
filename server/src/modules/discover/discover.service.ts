import { Injectable } from '@nestjs/common';

@Injectable()
export class DiscoverService {
  getLiveStreams(page: number = 1, limit: number = 10) {
    return {
      message: '成功獲取直播列表',
      data: {
        items: [
          {
            liveId: '1',
            streamerId: '1',
            streamerName: '主播名稱',
            title: '今天的直播',
            description: '歡迎來看我的直播',
            thumbnail: 'https://example.com/thumbnail.jpg',
            viewers: 1000,
            startTime: new Date().toISOString(),
            streamUrl: 'rtmp://example.com/stream',
          },
        ],
        total: 50,
        page,
        limit,
      },
    };
  }

  getNearbyUsers(latitude: number, longitude: number, page: number = 1) {
    return {
      message: '成功獲取附近用戶',
      data: {
        items: [
          {
            userId: '2',
            name: '附近用戶',
            avatar: 'https://example.com/avatar.jpg',
            bio: '我喜歡交朋友',
            gender: '女',
            distance: '100m',
            commonInterests: ['旅遊', '美食'],
            verified: false,
          },
        ],
        total: 20,
        page,
        limit: 10,
      },
    };
  }

  getForumPosts(page: number = 1, limit: number = 10) {
    return {
      message: '成功獲取論壇貼文',
      data: {
        items: [
          {
            postId: '1',
            authorId: '1',
            authorName: '貼文作者',
            authorAvatar: 'https://example.com/avatar.jpg',
            content: '這是一個有趣的話題',
            images: ['https://example.com/image1.jpg'],
            likes: 100,
            comments: 20,
            shares: 5,
            createdAt: new Date().toISOString(),
            liked: false,
          },
        ],
        total: 100,
        page,
        limit,
      },
    };
  }

  getRecommendedUsers(page: number = 1, limit: number = 10) {
    return {
      message: '成功獲取推薦用戶',
      data: {
        items: [
          {
            userId: '3',
            name: '推薦用戶',
            avatar: 'https://example.com/avatar.jpg',
            bio: '有趣的人',
            gender: '男',
            commonInterests: ['運動', '遊戲'],
            verified: true,
          },
        ],
        total: 30,
        page,
        limit,
      },
    };
  }

  likeForum(postId: string) {
    return {
      message: '已點讚',
      data: {
        postId,
        liked: true,
      },
    };
  }

  unlikeForum(postId: string) {
    return {
      message: '已取消點讚',
      data: {
        postId,
        liked: false,
      },
    };
  }
}
