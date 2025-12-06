# Taigun API 使用示例

## 基本信息

- **API Base URL**: `http://localhost:3000`
- **Swagger 文檔**: `http://localhost:3000/api`

## 認證 API

### 1. 用戶註冊

**請求:**

```http
POST /auth/register
Content-Type: application/json

{
  "name": "張三",
  "email": "zhangsan@example.com",
  "password": "password123",
  "gender": "男",
  "dateOfBirth": "1990-01-01"
}
```

**響應:**

```json
{
  "message": "註冊成功",
  "data": {
    "userId": "1",
    "name": "張三",
    "email": "zhangsan@example.com"
  }
}
```

### 2. 用戶登入

**請求:**

```http
POST /auth/login
Content-Type: application/json

{
  "username": "zhangsan@example.com",
  "password": "password123"
}
```

**響應:**

```json
{
  "message": "登入成功",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userId": "1",
    "name": "張三",
    "email": "zhangsan@example.com"
  }
}
```

### 3. 驗證訪問令牌

**請求:**

```http
GET /auth/validate
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**響應:**

```json
{
  "message": "驗證成功",
  "data": {
    "userId": "1",
    "isValid": true
  }
}
```

## 用戶 API

### 1. 獲取用戶個人資料

**請求:**

```http
GET /users/profile/1
Authorization: Bearer <token>
```

**響應:**

```json
{
  "userId": "1",
  "name": "張三",
  "email": "zhangsan@example.com",
  "gender": "男",
  "bio": "我是一個有趣的人",
  "avatar": "https://example.com/avatar.jpg",
  "verified": true,
  "followers": 100,
  "following": 50
}
```

### 2. 更新用戶個人資料

**請求:**

```http
PUT /users/profile/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "張三（更新）",
  "bio": "更新的簽名",
  "gender": "男"
}
```

### 3. 追蹤用戶

**請求:**

```http
POST /users/follow/2
Authorization: Bearer <token>
x-user-id: 1
```

**響應:**

```json
{
  "message": "已追蹤",
  "isFollowing": true
}
```

### 4. 獲取用戶設定

**請求:**

```http
GET /users/settings/1
Authorization: Bearer <token>
```

**響應:**

```json
{
  "pushNotification": true,
  "privacy": "public",
  "blockedUsers": [],
  "language": "zh-TW"
}
```

## 探索 API

### 1. 獲取直播列表

**請求:**

```http
GET /discover/live-streams?page=1&limit=10
Authorization: Bearer <token>
```

**響應:**

```json
{
  "message": "成功獲取直播列表",
  "data": {
    "items": [
      {
        "liveId": "1",
        "streamerId": "1",
        "streamerName": "主播名稱",
        "title": "今天的直播",
        "description": "歡迎來看我的直播",
        "thumbnail": "https://example.com/thumbnail.jpg",
        "viewers": 1000,
        "startTime": "2025-12-06T15:00:00Z",
        "streamUrl": "rtmp://example.com/stream"
      }
    ],
    "total": 50,
    "page": 1,
    "limit": 10
  }
}
```

### 2. 獲取附近用戶

**請求:**

```http
GET /discover/nearby?latitude=25.033&longitude=121.5654&page=1
Authorization: Bearer <token>
```

### 3. 獲取論壇貼文

**請求:**

```http
GET /discover/forum?page=1&limit=10
Authorization: Bearer <token>
```

### 4. 點讚論壇貼文

**請求:**

```http
POST /discover/forum/1/like
Authorization: Bearer <token>
```

## 聊天 API

### 1. 獲取對話列表

**請求:**

```http
GET /chat/conversations
Authorization: Bearer <token>
x-user-id: 1
```

**響應:**

```json
{
  "message": "成功獲取對話列表",
  "data": [
    {
      "conversationId": "1",
      "otherUserId": "2",
      "otherUserName": "朋友名稱",
      "otherUserAvatar": "https://example.com/avatar.jpg",
      "lastMessage": "最後一條訊息",
      "lastMessageTime": "2025-12-06T15:00:00Z",
      "unreadCount": 2,
      "online": true
    }
  ]
}
```

### 2. 發送訊息

**請求:**

```http
POST /chat/send
Authorization: Bearer <token>
Content-Type: application/json
x-user-id: 1

{
  "recipientId": "2",
  "content": "你好，這是一條測試訊息",
  "type": "text"
}
```

### 3. 獲取好友列表

**請求:**

```http
GET /chat/friends
Authorization: Bearer <token>
x-user-id: 1
```

### 4. 封鎖用戶

**請求:**

```http
POST /chat/block/3
Authorization: Bearer <token>
x-user-id: 1
```

## 貼文 API

### 1. 獲取貼文列表

**請求:**

```http
GET /posts?page=1&limit=10
Authorization: Bearer <token>
```

### 2. 發佈新貼文

**請求:**

```http
POST /posts
Authorization: Bearer <token>
Content-Type: application/json
x-user-id: 1

{
  "content": "這是一個有趣的貼文",
  "images": ["https://example.com/image1.jpg"],
  "videoUrl": "",
  "category": "travel"
}
```

**響應:**

```json
{
  "message": "貼文發佈成功",
  "data": {
    "postId": "2",
    "authorId": "1",
    "authorName": "作者名稱",
    "authorAvatar": "https://example.com/avatar.jpg",
    "content": "這是一個有趣的貼文",
    "images": ["https://example.com/image1.jpg"],
    "videoUrl": "",
    "category": "travel",
    "likes": 0,
    "comments": 0,
    "shares": 0,
    "createdAt": "2025-12-06T15:00:00Z",
    "liked": false
  }
}
```

### 3. 獲取貼文詳情

**請求:**

```http
GET /posts/1
Authorization: Bearer <token>
```

### 4. 點讚貼文

**請求:**

```http
POST /posts/1/like
Authorization: Bearer <token>
```

### 5. 獲取貼文留言

**請求:**

```http
GET /posts/1/comments?page=1
Authorization: Bearer <token>
```

### 6. 新增留言

**請求:**

```http
POST /posts/1/comments
Authorization: Bearer <token>
Content-Type: application/json
x-user-id: 1

{
  "content": "很讚！"
}
```

## 常見錯誤和解決方案

### 1. 401 Unauthorized

**原因**: 缺少有效的認證令牌
**解決方案**: 請先登入獲取 token，然後在請求頭中添加 `Authorization: Bearer <token>`

### 2. 400 Bad Request

**原因**: 請求參數不正確或缺少必填參數
**解決方案**: 檢查請求體和查詢參數是否符合 API 文檔

### 3. 404 Not Found

**原因**: 資源不存在（如找不到指定的用戶或貼文）
**解決方案**: 確認 ID 是否正確

## 使用 cURL 的示例

### 註冊用戶

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "張三",
    "email": "zhangsan@example.com",
    "password": "password123",
    "gender": "男",
    "dateOfBirth": "1990-01-01"
  }'
```

### 登入用戶

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "zhangsan@example.com",
    "password": "password123"
  }'
```

### 獲取用戶資料（需要 token）

```bash
curl -X GET http://localhost:3000/users/profile/1 \
  -H "Authorization: Bearer <token>"
```

## 更多信息

詳細的 API 文檔請訪問 Swagger：

```
http://localhost:3000/api
```
