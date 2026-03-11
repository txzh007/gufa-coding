# gufa-coding backend

最小后端骨架，目标是先支撑步骤 4 前端 P0 页面联调，而不是一次做成完整生产工程。

## 当前范围

已覆盖 MVP 最小闭环接口：

- `GET /api/questions`
- `GET /api/questions/:id`
- `POST /api/interview-sessions`
- `GET /api/interview-sessions/:id`
- `POST /api/interview-sessions/:id/records`
- `GET /api/interview-sessions/:id/answer-reviews`
- `GET /api/interview-sessions/:id/review-report`
- `POST /api/interview-sessions/:id/finish`
- `GET /api/study-plans`
- `GET /api/study-plans/:id`
- `POST /api/study-plans/generate`

## 设计取舍

- 运行时：原生 Node.js `http`，避免现在就引入过重框架
- 分层：`routes -> services -> repositories -> seed store`
- 数据：内存实现，初始值对齐 `21-MVP种子数据草案.md`
- 命名：接口名和核心实体名对齐 `13-API设计草案.md`

## 目录

- `src/server.js`：启动入口
- `src/routes/`：HTTP 路由
- `src/services/`：业务编排
- `src/repositories/`：数据读写
- `src/data/seed.js`：MVP seed + 内存 store

## 启动

```bash
cd projects/gufa-coding/backend
npm start
```

默认端口：`3010`

## 说明

- `POST /api/interview-sessions/:id/finish` 做了最小幂等处理：若会话已 `finished`，直接返回当前结果。
- 当前 answer reviews / review report / study plan 使用规则化 mock 生成，目的是先让前端能联调闭环页面。
- 后续若接数据库，可优先替换 `repositories` 层，不必先推翻 route / service 结构。
