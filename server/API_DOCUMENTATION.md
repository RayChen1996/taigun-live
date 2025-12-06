# Taigun API 文件

## 專案概述

本項目是根據 Taigun 社交直播平台的設計稿開發的 NestJS 後端服務。提供了完整的 REST API，並通過 Swagger 自動生成 API 文件。

## 功能模組

### 1. 認證模組 (Auth Module)

負責用戶的註冊、登入和令牌驗證。

**主要端點：**

- `POST /auth/register` - 用戶註冊
- `POST /auth/login` - 用戶登入
- `GET /auth/validate` - 驗證訪問令牌

### 2. 用戶模組 (Users Module)

管理用戶個人資料、設定、追蹤和粉絲功能。

**主要端點：**

- `GET /users/profile/:userId` - 獲取用戶個人資料
- `PUT /users/profile/:userId` - 更新用戶個人資料
- `GET /users/settings/:userId` - 獲取用戶設定
- `PUT /users/settings/:userId` - 更新用戶設定
- `POST /users/follow/:targetUserId` - 追蹤用戶
- `DELETE /users/follow/:targetUserId` - 取消追蹤用戶
- `GET /users/followers/:userId` - 獲取粉絲列表
- `GET /users/following/:userId` - 獲取追蹤列表

### 3. 探索模組 (Discover Module)

提供用戶發現新內容的功能，包括直播、附近用戶、論壇和推薦。

**主要端點：**

- `GET /discover/live-streams` - 獲取直播列表
- `GET /discover/nearby` - 獲取附近用戶（基於地理位置）
- `GET /discover/forum` - 獲取論壇貼文
- `GET /discover/recommended` - 獲取推薦用戶
- `POST /discover/forum/:postId/like` - 點讚論壇貼文
- `DELETE /discover/forum/:postId/like` - 取消點讚論壇貼文

### 4. 聊天模組 (Chat Module)

管理即時通訊功能，包括訊息、對話、好友列表和封鎖功能。

**主要端點：**

- `GET /chat/conversations` - 獲取對話列表
- `GET /chat/messages/:conversationId` - 獲取對話訊息
- `POST /chat/send` - 發送訊息
- `PUT /chat/conversations/:conversationId/read` - 標記對話為已讀
- `GET /chat/friends` - 獲取好友列表
- `POST /chat/block/:blockUserId` - 封鎖用戶
- `DELETE /chat/block/:blockUserId` - 解除封鎖用戶

### 5. 貼文模組 (Posts Module)

管理用戶發佈的內容，包括貼文的 CRUD 操作和留言。

**主要端點：**

- `GET /posts` - 獲取貼文列表（分頁）
- `POST /posts` - 發佈新貼文
- `GET /posts/:postId` - 獲取貼文詳情
- `PUT /posts/:postId` - 編輯貼文
- `DELETE /posts/:postId` - 刪除貼文
- `POST /posts/:postId/like` - 點讚貼文
- `DELETE /posts/:postId/like` - 取消點讚貼文
- `GET /posts/:postId/comments` - 獲取貼文留言
- `POST /posts/:postId/comments` - 新增留言

## 快速開始

### 環境要求

- Node.js >= 18.x
- npm >= 9.x

### 安裝依賴

```bash
cd server
npm install
```

### 開發模式

```bash
npm run start:dev
```

應用將在 `http://localhost:3000` 啟動。

### 生產構建

```bash
npm run build
npm run start:prod
```

## API 文檔

### 訪問 Swagger 文件

當服務器運行時，訪問以下地址查看完整的 API 文檔：

```
http://localhost:3000/api
```

Swagger 文件包含：

- 所有可用的端點
- 請求和響應示例
- 參數說明和驗證規則
- 認證方式說明

## 認證

### Bearer Token

大多數 API 端點都需要 Bearer Token 認證。

在請求頭中添加：

```
Authorization: Bearer <token>
```

或使用 Swagger 文件中的 "Authorize" 按鈕輸入 Token。

### 用戶ID Header

某些端點使用自定義 header 來傳遞用戶ID：

```
x-user-id: <userId>
```

## 數據格式

### 成功響應格式

```json
{
  "message": "操作成功描述",
  "data": {
    // 相關數據
  }
}
```

### 分頁查詢

支持分頁的端點接受以下查詢參數：

- `page` - 頁碼（默認值：1）
- `limit` - 每頁數量（默認值：10）

分頁響應格式：

```json
{
  "message": "成功獲取列表",
  "data": {
    "items": [...],
    "total": 100,
    "page": 1,
    "limit": 10
  }
}
```

## 專案結構

```
server/
├── src/
│   ├── modules/
│   │   ├── auth/           # 認證模組
│   │   ├── users/          # 用戶模組
│   │   ├── discover/       # 探索模組
│   │   ├── chat/           # 聊天模組
│   │   └── posts/          # 貼文模組
│   ├── common/
│   │   └── dto/            # 共用 DTO
│   ├── app.module.ts       # 主模組
│   └── main.ts             # 應用入口
├── dist/                   # 編譯輸出
├── package.json
└── tsconfig.json
```

## 主要技術棧

- **框架**: NestJS 11.0.1
- **文檔**: Swagger/OpenAPI
- **驗證**: class-validator
- **轉換**: class-transformer
- **語言**: TypeScript

## 開發建議

### 添加新的 API 端點

1. 在相應的模組中的 `.dto.ts` 文件中定義 DTO
2. 在 `.controller.ts` 中添加新的方法
3. 在 `.service.ts` 中實現業務邏輯
4. 使用 `@ApiOperation`, `@ApiResponse` 等裝飾器添加 Swagger 文件

### Swagger 裝飾器示例

```typescript
@Get(':id')
@ApiOperation({ summary: '獲取用戶' })
@ApiParam({ name: 'id', description: '用戶ID' })
@ApiResponse({ status: 200, description: '成功', type: UserDto })
getUser(@Param('id') id: string) {
  // 實現
}
```

## 許可證

UNLICENSED

## 聯繫方式

如有問題或建議，請通過項目問題追蹤器聯繫。
