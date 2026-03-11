# API 设计草案 - 古法编程

## 1. 设计目标

- 支持题库、项目案例、模拟面试、逐题评分、会话复盘和学习计划六个核心能力
- 保持接口语义清晰，便于前后端分离开发
- 让数据模型、业务流程和接口命名尽量一一对应
- 为后续 AI 工作流和异步任务扩展留空间

## 2. 认证

### POST /api/auth/login

- 用途：用户登录
- 返回：token、用户信息

### GET /api/auth/me

- 用途：获取当前登录用户信息

## 3. 题库模块

### GET /api/questions

- 用途：分页查询题库
- 支持参数：keyword、direction、difficulty、tag、page、pageSize

### GET /api/questions/:id

- 用途：获取单题详情
- 返回重点字段：standardAnswer、projectAnswerExample、gapJudgement、commonPitfalls、followUpExamples
- 说明：页面展示文案统一映射为“标准回答 / 项目内回答模板 / 当前缺口判断 / 常见误区 / 追问示例”

### POST /api/questions

- 用途：创建题目
- 请求体重点字段：title、content、direction、difficulty、categoryId、standardAnswer、projectAnswerExample、gapJudgement、commonPitfalls、followUpExamples、tagIds

### PATCH /api/questions/:id

- 用途：更新题目
- 说明：支持补录项目内回答模板、当前缺口判断、常见误区和追问示例

### DELETE /api/questions/:id

- 用途：删除题目

## 4. 项目案例模块

### GET /api/project-cases

- 用途：查询项目案例列表

### GET /api/project-cases/:id

- 用途：查询单个项目案例

### POST /api/project-cases

- 用途：新增项目案例

### PATCH /api/project-cases/:id

- 用途：更新项目案例

### DELETE /api/project-cases/:id

- 用途：删除项目案例

## 5. 模拟面试模块

### POST /api/interview-sessions

- 用途：创建一次模拟面试会话
- 请求体：direction、level、projectCaseIds、mode

### GET /api/interview-sessions/:id

- 用途：获取面试会话详情
- 返回重点：会话基础信息、关联项目案例、问答记录、逐题评分状态、复盘状态

### POST /api/interview-sessions/:id/records

- 用途：写入一轮问答记录
- 请求体：questionId、questionText、answerText、followUpText、sourceType

### GET /api/interview-sessions/:id/answer-reviews

- 用途：按会话查看全部逐题评分结果
- 数据对应：`answer_reviews`

### GET /api/interview-sessions/:id/review-report

- 用途：按会话查看当前复盘报告
- 数据对应：`review_reports`

### POST /api/interview-sessions/:id/finish

- 用途：结束会话并触发逐题评分与会话级复盘报告生成
- 约束：需要保证幂等，避免重复生成多份 `review_reports`

## 6. 逐题评分模块

说明：`answer_reviews` 对应逐题评分，和会话级 `review_reports` 分开。

### GET /api/answer-reviews/:id

- 用途：查看单条逐题评分详情

### POST /api/answer-reviews

- 用途：补录或重算逐题评分

## 7. 会话复盘模块

说明：会话级复盘统一对应数据模型中的 `review_reports`，不再使用含混的 reviews 命名。

### GET /api/review-reports

- 用途：获取复盘报告列表

### POST /api/review-reports

- 用途：创建或补录会话级复盘报告

### GET /api/review-reports/:id

- 用途：获取复盘报告详情

### PATCH /api/review-reports/:id

- 用途：更新复盘报告

## 8. 学习计划模块

### GET /api/study-plans

- 用途：查询学习计划列表

### GET /api/study-plans/:id

- 用途：查询单个学习计划详情

### POST /api/study-plans/generate

- 用途：根据复盘报告生成学习计划
- 请求体重点字段：reviewReportId
- 说明：数据来源统一是 `review_reports`

### PATCH /api/study-plans/:id

- 用途：更新学习计划状态或补充建议

## 9. AI 模块

### POST /api/ai/mock-interview/start

- 用途：启动模拟面试任务

### POST /api/ai/mock-interview/follow-up

- 用途：生成追问

### POST /api/ai/review/score

- 用途：对单题回答评分，产出 `answer_reviews`

### POST /api/ai/review/report

- 用途：生成会话级复盘报告，产出 `review_reports`

### POST /api/ai/study-plan/generate

- 用途：根据 `review_reports` 生成学习建议，供 `study_plans` 落库

## 10. 管理与统计模块

### GET /api/dashboard/overview

- 用途：获取首页概览数据

### GET /api/dashboard/weak-points

- 用途：获取薄弱项统计

### GET /api/dashboard/directions

- 用途：获取四大方向掌握情况

## 11. 当前接口收敛约束

1. 逐题评分统一叫 `answer_reviews`，不要再混入 `record_reviews`、`question_reviews` 等命名。
2. 会话复盘统一叫 `review_reports`，不要再出现泛化的 `reviews` 作为会话总结接口名。
3. 学习计划统一从 `review_reports` 生成，对外请求字段使用 `reviewReportId`，对内数据字段对应 `source_review_report_id`。
4. `POST /api/interview-sessions/:id/finish`、`GET /api/interview-sessions/:id/review-report`、`POST /api/study-plans/generate` 三个接口要能串成当前 MVP 的最小闭环。
