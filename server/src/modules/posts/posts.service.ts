import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  getPosts(page: number = 1, limit: number = 10) {
    return {
      message: '成功獲取貼文列表',
      data: {
        posts: [
          {
            postId: '1',
            authorId: '1',
            authorName: '作者名稱',
            authorAvatar: 'https://example.com/avatar.jpg',
            content: '這是一個有趣的貼文',
            images: ['https://example.com/image1.jpg'],
            videoUrl: '',
            category: 'travel',
            likes: 100,
            comments: 20,
            shares: 5,
            createdAt: new Date().toISOString(),
            liked: false,
          },
        ],
        total: 50,
        page,
        limit,
      },
    };
  }

  createPost(userId: string, data: any) {
    return {
      message: '貼文發佈成功',
      data: {
        postId: '2',
        authorId: userId,
        authorName: '作者名稱',
        authorAvatar: 'https://example.com/avatar.jpg',
        content: data?.content || '',
        images: data?.images || [],
        videoUrl: data?.videoUrl || '',
        category: data?.category || 'other',
        likes: 0,
        comments: 0,
        shares: 0,
        createdAt: new Date().toISOString(),
        liked: false,
      },
    };
  }

  getPostDetail(postId: string) {
    return {
      message: '成功獲取貼文詳情',
      data: {
        postId,
        authorId: '1',
        authorName: '作者名稱',
        authorAvatar: 'https://example.com/avatar.jpg',
        content: '這是一個有趣的貼文',
        images: ['https://example.com/image1.jpg'],
        videoUrl: '',
        category: 'travel',
        likes: 100,
        comments: 20,
        shares: 5,
        createdAt: new Date().toISOString(),
        liked: false,
      },
    };
  }

  updatePost(postId: string, data: any) {
    return {
      message: '貼文更新成功',
      data: {
        postId,
        ...data,
      },
    };
  }

  deletePost(postId: string) {
    return {
      message: '貼文刪除成功',
      data: {
        postId,
      },
    };
  }

  likePost(postId: string) {
    return {
      message: '已點讚',
      data: {
        postId,
        liked: true,
      },
    };
  }

  unlikePost(postId: string) {
    return {
      message: '已取消點讚',
      data: {
        postId,
        liked: false,
      },
    };
  }

  getComments(postId: string, page: number = 1) {
    return {
      message: '成功獲取留言列表',
      data: {
        comments: [
          {
            commentId: '1',
            authorId: '2',
            authorName: '留言者',
            authorAvatar: 'https://example.com/avatar.jpg',
            content: '很讚！',
            likes: 10,
            createdAt: new Date().toISOString(),
          },
        ],
        total: 20,
        page,
        limit: 10,
      },
    };
  }

  addComment(postId: string, userId: string, data: any) {
    return {
      message: '留言成功',
      data: {
        commentId: '2',
        authorId: userId,
        authorName: '用戶名稱',
        authorAvatar: 'https://example.com/avatar.jpg',
        content: data?.content || '',
        likes: 0,
        createdAt: new Date().toISOString(),
      },
    };
  }
}
