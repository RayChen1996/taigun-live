<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

**Taigun Backend — 服務端說明**

**簡介**

這個資料夾 (`server/`) 包含 Taigun App 的後端（NestJS）範例實作，提供認證、用戶、探索（大廳/直播/附近/論壇）、聊天與貼文等 REST API。此實作目前為範例（mock 回傳資料），可作為前端整合或進一步開發的起點。

**主要特性**

- 使用 NestJS（TypeScript）建立模組化 API
- 支援 Swagger 文件（自動產生，預設路徑 `/api`）
- 範例模組：`auth`, `users`, `discover`, `chat`, `posts`

**相依套件（重點）**

- Node.js
- NestJS
- @nestjs/swagger, swagger-ui-express（API 文件）
- class-validator / class-transformer（DTO 驗證）

**快速開始（於 `server` 資料夾執行）**

Windows cmd 範例：

```cmd
cd d:\hex\taigun-live\server
npm install
npm run start:dev
```

或生產模式

```cmd
npm run build
npm run start:prod
```

**Swagger（API 文件）**

- 啟動後，開啟瀏覽器並造訪： `http://localhost:3000/api`
- 文件會列出各模組的路由、請求/回傳 DTO 以及範例。

**環境變數**

- 本範例沒有強制的 `.env` 需求。若未來需要：
  - 建議在根目錄或 `server/` 建立 `.env`，並在 `main.ts` 或 config 中載入。

**主要路由（摘要）**

- 認證（Auth）
  - POST `/auth/register` — 註冊
  - POST `/auth/login` — 登入（回傳 access token mock）
  - GET `/auth/validate` — 驗證 token（需 Bearer token）
- 用戶（Users）
  - GET `/users/profile/:userId` — 取得個人資料
  - PUT `/users/profile/:userId` — 更新個人資料
  - GET `/users/settings/:userId` — 取得設定
  - PUT `/users/settings/:userId` — 更新設定
  - POST `/users/follow/:targetUserId` — 追蹤使用者（需 header `x-user-id`）
  - DELETE `/users/follow/:targetUserId` — 取消追蹤
  - GET `/users/followers/:userId` — 取得粉絲
  - GET `/users/following/:userId` — 取得追蹤清單
- 探索（Discover）
  - GET `/discover/live-streams` — 直播列表（支援 `page`, `limit`）
  - GET `/discover/nearby?latitude=&longitude=` — 附近用戶（需 GPS）
  - GET `/discover/forum` — 論壇貼文
  - POST `/discover/forum/:postId/like` — 論壇點讚
  - DELETE `/discover/forum/:postId/like` — 取消點讚
- 聊天（Chat）
  - GET `/chat/conversations` — 取得會話列表（需 header `x-user-id`）
  - GET `/chat/messages/:conversationId` — 取得訊息列表（支援 `page`）
  - POST `/chat/send` — 發送訊息（需 header `x-user-id`）
  - PUT `/chat/conversations/:conversationId/read` — 標記已讀
  - GET `/chat/friends` — 好友列表（需 header `x-user-id`）
  - POST `/chat/block/:blockUserId` — 封鎖
  - DELETE `/chat/block/:blockUserId` — 解除封鎖
- 貼文（Posts）
  - GET `/posts` — 取得貼文列表（支援 `page`, `limit`）
  - POST `/posts` — 發佈貼文（需 header `x-user-id`）
  - GET `/posts/:postId` — 貼文詳情
  - PUT `/posts/:postId` — 編輯貼文
  - DELETE `/posts/:postId` — 刪除貼文
  - POST `/posts/:postId/like` — 點讚貼文
  - DELETE `/posts/:postId/like` — 取消點讚
  - GET `/posts/:postId/comments` — 取得留言（支援 `page`）
  - POST `/posts/:postId/comments` — 新增留言（需 header `x-user-id`）

**範例 curl 指令（快速測試）**

- 登入（回傳 mock token）

```bash
curl -X POST "http://localhost:3000/auth/login" -H "Content-Type: application/json" -d "{\"username\":\"user@example.com\",\"password\":\"password123\"}"
```

- 取得個人資料（不需實際 token，本範例使用 header `x-user-id` 作為 mock）

```bash
curl -X GET "http://localhost:3000/users/profile/1" -H "x-user-id: 1"
```

- 取得貼文列表

```bash
curl -X GET "http://localhost:3000/posts?page=1&limit=10"
```

**開發注意事項**

- 目前 service 主要回傳 mock 資料，欲串接資料庫請在各模組服務中整合 ORM（例如 TypeORM / Prisma）與實作真實儲存邏輯。
- 若要使用 JWT 驗證：安裝並設定 `@nestjs/jwt`，在 `auth` 模組中實作 token 簽發與驗證策略。
- 若要支援檔案上傳（貼文圖片、頭像等），可使用 `@nestjs/platform-express` 與 Multer。

**後續建議**

- 建立 `.env.example` 並加入 DB 與 JWT 設定範本
- 新增整合測試與單元測試
- 整合 CI/CD（例如 GitHub Actions）與部署流程

---

如需我幫忙：

- 我可以把 `README` 中的 curl 範例抽成 `API_EXAMPLES.md`，或幫你建立 `.env.example` 與 Postman / Insomnia 匯出檔。
- 也可以把 mock service 改為接資料庫（Prisma / TypeORM），你想先做哪一項？

最後更新時間： 2025-12-06
