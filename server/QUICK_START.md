# Taigun API - 快速開始指南

## ✨ 概述

Taigun 是一個社交直播平台，本項目是該平台的完整 NestJS 後端 API 服務。已根據設計稿實現了所有主要功能模組和 API 端點。

## 🚀 快速啟動

### 步驟 1: 安裝依賴

```bash
cd server
npm install
```

### 步驟 2: 啟動開發服務器

```bash
npm run start:dev
```

### 步驟 3: 訪問 Swagger 文檔

打開瀏覽器，訪問：

```
http://localhost:3000/api
```

就這樣！你現在可以看到完整的 API 文檔並進行測試。

## 📋 項目內容

### ✅ 已實現的功能

1. **認證系統** (3 個 API)
   - 用戶註冊
   - 用戶登入
   - 令牌驗證

2. **用戶管理** (7 個 API)
   - 獲取/更新個人資料
   - 用戶設定
   - 追蹤/粉絲功能

3. **探索功能** (6 個 API)
   - 直播列表
   - 附近用戶（地理位置）
   - 論壇貼文
   - 推薦用戶
   - 點讚功能

4. **聊天系統** (8 個 API)
   - 對話列表
   - 訊息收發
   - 好友列表
   - 封鎖功能

5. **貼文分享** (9 個 API)
   - 發佈/編輯/刪除貼文
   - 點讚功能
   - 留言系統

**總計: 33 個 API 端點，完整的 REST API 實現**

## 📁 文檔

- **API_DOCUMENTATION.md** - 完整的 API 文檔
- **API_EXAMPLES.md** - 使用示例和 cURL 命令
- **PROJECT_COMPLETION_REPORT.md** - 項目完成報告
- **.env.example** - 環境變量配置示例

## 🛠️ 主要技術

- **NestJS 11.0.1** - 現代 Node.js 框架
- **TypeScript** - 類型安全
- **Swagger/OpenAPI** - 自動化 API 文檔
- **class-validator** - 數據驗證
- **CORS 支持** - 跨域請求

## 📊 API 統計

| 模組     | 端點數 |
| -------- | ------ |
| 認證     | 3      |
| 用戶     | 7      |
| 探索     | 6      |
| 聊天     | 8      |
| 貼文     | 9      |
| **總計** | **33** |

## 🔐 認證

所有受保護的 API 端點都使用 Bearer Token 認證。

在 Swagger 中：

1. 點擊右上角的 "Authorize" 按鈕
2. 在 Bearer 令牌字段中輸入令牌
3. 點擊 "Authorize"

## 💻 開發命令

```bash
# 開發
npm run start:dev          # 啟動開發服務器（監視模式）
npm run start:debug        # 調試模式

# 構建
npm run build             # 構建生產版本

# 運行
npm run start:prod        # 運行生產版本

# 測試
npm run test              # 單元測試
npm run test:e2e          # E2E 測試

# 代碼質量
npm run lint              # ESLint 檢查
npm run format            # 代碼格式化
```

## 🔍 測試 API

### 方法 1: Swagger UI（推薦）

1. 訪問 `http://localhost:3000/api`
2. 在每個端點下點擊 "Try it out"
3. 填入參數並執行

### 方法 2: cURL

```bash
# 例如：用戶登入
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user@example.com",
    "password": "password123"
  }'
```

### 方法 3: Postman/Insomnia

1. 導入 Swagger JSON: `http://localhost:3000/api-json`
2. 開始測試

## 📚 使用示例

### 1. 用戶註冊

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "張三",
    "email": "user@example.com",
    "password": "password123",
    "gender": "男",
    "dateOfBirth": "1990-01-01"
  }'
```

### 2. 用戶登入

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "user@example.com",
    "password": "password123"
  }'
```

### 3. 獲取用戶資料

```bash
curl -X GET http://localhost:3000/users/profile/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

更多示例請查看 **API_EXAMPLES.md**

## 🎯 下一步

### 開發環境配置

```bash
# 複製環境變量模板
cp .env.example .env

# 編輯 .env 文件配置你的設置
```

### 探索項目結構

```
src/
├── modules/          # 功能模組
│   ├── auth/        # 認證
│   ├── users/       # 用戶
│   ├── discover/    # 探索
│   ├── chat/        # 聊天
│   └── posts/       # 貼文
├── common/           # 通用代碼
└── main.ts          # 應用入口
```

## 🐛 常見問題

### 1. 端口已被佔用

如果 3000 端口已被使用，設置 PORT 環境變量：

```bash
PORT=3001 npm run start:dev
```

### 2. 無法訪問 Swagger

確保服務器正常運行：

```bash
# 應該看到類似的輸出
Server running on http://localhost:3000
Swagger API docs available at http://localhost:3000/api
```

### 3. 編譯錯誤

清除 dist 文件夾並重新構建：

```bash
rm -rf dist
npm run build
```

## 📞 支持

- 查看 **API_DOCUMENTATION.md** 了解詳細的 API 說明
- 查看 **API_EXAMPLES.md** 了解使用示例
- 查看 **PROJECT_COMPLETION_REPORT.md** 了解項目信息

## 📄 許可證

UNLICENSED

---

**開發完成日期**: 2025-12-06
**框架版本**: NestJS 11.0.1
**API 端點總數**: 33
**文檔類型**: Swagger/OpenAPI 3.0.0

🎉 **祝你使用愉快！**
