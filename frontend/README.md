# gufa-coding frontend

步骤 4 的最小前端 P0 页面，目标是先把 `题库 -> 模拟面试 -> 复盘 -> 学习计划` 的 MVP 闭环做成可见、可联调的界面。

## 技术选择

- Vite
- 原生 JavaScript SPA
- 单文件状态管理，优先轻量、可扩展

## 页面范围

- 题库列表与题目详情
- 发起模拟面试
- 记录问答过程
- 结束会话并查看复盘
- 基于复盘生成学习计划

## 运行

```bash
cd projects/gufa-coding/frontend
npm install
npm run dev
```

默认前端地址：`http://localhost:5173`

## 后端联调

前端开发环境默认通过 Vite 代理把 `/api` 和 `/health` 转发到 `http://localhost:3010`。

先启动后端：

```bash
cd projects/gufa-coding/backend
npm install
npm start
```

如果后端地址不同，可以在浏览器地址栏追加 `?apiBase=http://你的地址`，跳过默认代理并直连指定服务，例如：

```text
http://localhost:5173/?apiBase=http://localhost:3010
```

## mock fallback

当前前端对 `题库`、`面试会话`、`复盘`、`学习计划` 走真实后端接口。

由于现有最小后端暂未提供 `project_cases` 列表接口，页面里的项目案例选择使用前端内置的最小候选数据，仅用于创建会话时传 `projectCaseIds`。

如果后续后端补上项目案例接口，只需要替换 `src/main.js` 里的 `projectCaseOptions` 来源，不需要重做页面结构。

## 自检建议

1. 打开页面后确认题库列表可加载
2. 选择题目并点击 `用这题开始模拟`
3. 填写回答并提交至少 1 轮记录
4. 点击 `结束本场面试并生成复盘`
5. 点击 `基于本次复盘生成学习计划`
