# MVP 种子数据草案 - 古法编程

> 目标：给当前 MVP 提供一批可直接演示的初始化数据，确保能完整串起：
> `questions -> project_cases -> interview_sessions -> interview_records -> answer_reviews -> review_reports -> study_plans`
>
> 说明：本文档以“接近真实初始化数据”的方式组织，字段命名优先对齐 `12-数据模型草案.md` 与 `13-API设计草案.md`，方便后续直接翻译为 SQL / Prisma seed / JSON fixtures。

---

## 1. 使用范围

本批 seed 用于支撑以下 Demo 动线：

1. 进入题库，按方向浏览题目
2. 查看题目详情中的标准回答、项目内回答模板、缺口判断、常见误区、追问示例
3. 在项目案例页查看候选人的真实项目背景
4. 发起一次模拟面试会话，绑定项目案例
5. 看到至少 4 轮问答记录与逐题评分 `answer_reviews`
6. 会话结束后查看整场复盘 `review_reports`
7. 基于复盘生成学习计划 `study_plans`

---

## 2. Seed 设计原则

1. **优先可演示**：题目数量不追求大而全，但每条都尽量像真实产品初始化数据。
2. **方向覆盖完整**：questions 至少覆盖前端 / 后端 / 运维 / AI 四个方向。
3. **项目语境统一**：项目案例围绕同一位候选人的求职故事展开，避免数据彼此割裂。
4. **字段尽量贴近表结构**：文档内统一使用数据层命名，如 `project_answer_example`、`gap_judgement`、`follow_up_examples`。
5. **闭环可串联**：至少提供 1 条完整示例链路，能直接映射到面试页、复盘页、学习计划页。

---

## 3. 基础 seed

## 3.1 users

```json
[
  {
    "id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "name": "Tan Demo",
    "email": "tan.demo@gufa.local",
    "created_at": "2026-03-10T09:00:00+08:00",
    "updated_at": "2026-03-10T09:00:00+08:00"
  }
]
```

## 3.2 question_categories

```json
[
  {
    "id": "1caa1000-0000-4000-8000-000000000001",
    "name": "JavaScript 与浏览器机制",
    "direction": "frontend"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000002",
    "name": "React 工程化",
    "direction": "frontend"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000003",
    "name": "接口设计与一致性",
    "direction": "backend"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000004",
    "name": "缓存与性能",
    "direction": "backend"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000005",
    "name": "容器化与部署",
    "direction": "devops"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000006",
    "name": "日志监控与稳定性",
    "direction": "devops"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000007",
    "name": "RAG 与检索策略",
    "direction": "ai"
  },
  {
    "id": "1caa1000-0000-4000-8000-000000000008",
    "name": "AI 评分与工作流",
    "direction": "ai"
  }
]
```

## 3.3 question_tags

```json
[
  { "id": "2tag0000-0000-4000-8000-000000000001", "name": "高频" },
  { "id": "2tag0000-0000-4000-8000-000000000002", "name": "项目表达" },
  { "id": "2tag0000-0000-4000-8000-000000000003", "name": "Demo核心链路" },
  { "id": "2tag0000-0000-4000-8000-000000000004", "name": "系统设计" },
  { "id": "2tag0000-0000-4000-8000-000000000005", "name": "稳定性" },
  { "id": "2tag0000-0000-4000-8000-000000000006", "name": "RAG" },
  { "id": "2tag0000-0000-4000-8000-000000000007", "name": "评分链路" }
]
```

---

## 4. questions seed

> 当前给出 8 条高质量 questions seed，每个方向 2 条，足够支撑 MVP 演示、筛选与详情页展示。

```json
[
  {
    "id": "3qfe0000-0000-4000-8000-000000000001",
    "title": "什么是事件循环（Event Loop），它为什么会影响流式面试页面的交互体验？",
    "content": "请解释 JavaScript 的事件循环机制，并结合真实项目说明它为什么会影响输入框响应、流式输出渲染和自动滚动等交互。",
    "direction": "frontend",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000001",
    "standard_answer": "事件循环的核心是同步任务先进入调用栈执行，异步回调在条件满足后进入任务队列，等待调用栈清空再调度。微任务通常在当前宏任务结束后优先执行。真实项目中，如果把流式渲染、自动滚动、输入态更新混在一起处理，就可能因为更新节奏不当导致掉帧、闪烁或状态覆盖。",
    "project_answer_example": "在古法编程的模拟面试页里，我把输入框状态、流式回答片段、自动滚动触发拆成不同状态源。比如用户输入留在局部状态，流式回答片段按 chunk 进入独立 store，自动滚动放到 effect 节流处理。这样可以避免 Promise 微任务频繁刷新时把输入态和渲染态互相污染。",
    "gap_judgement": "候选人通常能说出事件循环定义，但容易停在概念层，缺少和流式 UI、自动滚动、状态拆分相关的真实例子。",
    "common_pitfalls": "只会背宏任务和微任务；把所有状态混进一个 store；无法解释为什么页面会闪烁或输入迟滞。",
    "follow_up_examples": [
      "Promise 回调和 setTimeout 谁先执行，为什么？",
      "如果流式返回很快，自动滚动为什么会抖动？你会怎么改？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:00:00+08:00",
    "updated_at": "2026-03-10T10:00:00+08:00"
  },
  {
    "id": "3qfe0000-0000-4000-8000-000000000002",
    "title": "为什么前端状态管理要分层？",
    "content": "请结合一个带题库、模拟面试、复盘页的前端项目，说明哪些状态应该放本地、哪些走查询缓存、哪些才适合全局共享。",
    "direction": "frontend",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000002",
    "standard_answer": "状态管理分层的目标是让不同生命周期、共享范围和更新频率的数据放在合适位置。局部交互状态放组件内，服务端数据走查询缓存，会话级共享状态再放全局容器。这样更利于维护和性能优化。",
    "project_answer_example": "在古法编程里，我会把题库筛选条件放页面状态，把题目详情和复盘报告交给查询层缓存，把当前 interview_session 的流式对话、当前轮次、发送状态放到独立 store。这样题库页、面试页、复盘页不会因为状态职责混乱互相影响。",
    "gap_judgement": "候选人容易停在 React Query / Zustand 工具比较层，缺少结合页面职责拆状态的能力。",
    "common_pitfalls": "把所有状态都全局化；把服务端数据和交互过程态混在一起；回答中没有真实页面结构。",
    "follow_up_examples": [
      "什么状态你绝不会放进全局 store？",
      "如果 interview_session 切换后出现旧会话残留，你会怎么排查？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:05:00+08:00",
    "updated_at": "2026-03-10T10:05:00+08:00"
  },
  {
    "id": "3qbe0000-0000-4000-8000-000000000003",
    "title": "什么是幂等？为什么 finish 接口必须考虑幂等？",
    "content": "请解释幂等的含义，并结合模拟面试结束接口说明如果不做幂等会出现什么问题。",
    "direction": "backend",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000003",
    "standard_answer": "幂等指同一请求执行一次和执行多次，最终结果一致。对于结束面试这类操作，如果用户重复点击或网络重试，没有幂等就可能重复写入 review_report、重复触发评分或造成状态混乱。",
    "project_answer_example": "在古法编程里，`POST /api/interview-sessions/:id/finish` 我会先检查 session 状态，如果已是 finished 就直接返回当前结果；同时保证 `review_reports.session_id` 唯一，避免生成多份整场复盘。若后续接消息队列，还会在任务层增加去重键。",
    "gap_judgement": "候选人通常能背定义，但容易忽略接口层、数据库层、任务层三层同时兜底。",
    "common_pitfalls": "把幂等理解成禁止重复请求；只写 if 判断，不加唯一约束；不区分同步返回和异步生成。",
    "follow_up_examples": [
      "如果 finish 第一次已把 session 改成 finished，但 review_report 还没生成成功，该怎么处理？",
      "幂等和事务边界是什么关系？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:10:00+08:00",
    "updated_at": "2026-03-10T10:10:00+08:00"
  },
  {
    "id": "3qbe0000-0000-4000-8000-000000000004",
    "title": "事务边界应该怎么划分？",
    "content": "请结合创建面试会话、写入问答记录、生成复盘报告三个场景说明事务边界如何划分更合理。",
    "direction": "backend",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000003",
    "standard_answer": "事务边界的核心是把必须一起成功或失败的写操作包成原子单元，同时避免把长耗时、外部调用、重试链路硬塞进一个大事务。",
    "project_answer_example": "我会把创建 interview_session 和绑定 project_case 关系放进一个事务，因为这是同步原子写入；但 finish 后的 answer_reviews、review_reports、study_plans 生成不会全部塞进一个数据库事务，而是先固化结束状态和问答记录，再以幂等方式推进后续生成。这样既保证一致性，也不会让 AI 调用把事务拖得过长。",
    "gap_judgement": "候选人容易把 ACID 背熟，但讲不清楚什么时候该拆事务、什么时候该做补偿。",
    "common_pitfalls": "把 AI 调用包进事务；事务过大；没有失败重试或补录思路。",
    "follow_up_examples": [
      "review_report 生成失败后，用户页上应该看到什么状态？",
      "如果 answer_reviews 已生成但 review_reports 失败，如何保证最终一致？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:15:00+08:00",
    "updated_at": "2026-03-10T10:15:00+08:00"
  },
  {
    "id": "3qdo0000-0000-4000-8000-000000000005",
    "title": "Docker 在这个项目的 Demo 阶段解决了什么问题？",
    "content": "请不要泛泛而谈 Docker 定义，重点说明它在一个 web + api + db 的 Demo 项目里到底解决了哪些具体问题。",
    "direction": "devops",
    "difficulty": "junior",
    "category_id": "1caa1000-0000-4000-8000-000000000005",
    "standard_answer": "Docker 通过容器化把应用和依赖一起打包，减少环境差异。对于 Demo 项目，它最直接的价值是让本地、测试机和演示环境用同一套镜像和 compose 配置启动，降低『只在我电脑能跑』的风险。",
    "project_answer_example": "在古法编程里，我会把 web、api、postgres 放进 compose，前端和后端都用明确的环境变量配置。这样无论在自己电脑还是演示机，只要 `docker compose up` 就能拉起最小闭环。对于面试场景，这能证明我不仅写了功能，也考虑了可运行性和交付方式。",
    "gap_judgement": "候选人容易只讲容器和虚拟机区别，缺少结合项目部署和演示场景的回答。",
    "common_pitfalls": "只会说环境一致；说不出容器里有哪些服务；不提 compose 编排和环境变量。",
    "follow_up_examples": [
      "web 和 api 的镜像你会怎么拆？",
      "如果数据库还没 ready，api 启动失败怎么处理？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:20:00+08:00",
    "updated_at": "2026-03-10T10:20:00+08:00"
  },
  {
    "id": "3qdo0000-0000-4000-8000-000000000006",
    "title": "为什么这个项目要先做可观测性最小闭环？",
    "content": "请结合 AI 面试与复盘链路，说明日志、健康检查和基础告警为什么比复杂监控大盘更先做。",
    "direction": "devops",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000006",
    "standard_answer": "可观测性最小闭环是指先具备发现问题、定位问题、回看问题的能力。对 AI 产品来说，接口成功不代表业务成功，还需要知道评分有没有生成、复盘有没有落库、调用哪里失败。",
    "project_answer_example": "在古法编程里，我会先给请求链路补 `request_id`、`session_id`、`user_id`、`step` 这些结构化日志字段，再做 `/health` 健康检查和『finish 后 60 秒未生成 review_report』这类业务级告警。因为这个项目最容易出问题的是 AI 工作流断在中间，而不是 CPU 打满。",
    "gap_judgement": "候选人常把运维回答停在机器监控层，缺少和业务关键路径的绑定。",
    "common_pitfalls": "只监控机器指标；没有结构化日志字段；不会定义业务失败阈值。",
    "follow_up_examples": [
      "你认为这条链路最关键的日志字段有哪些？",
      "健康检查通过但 review_report 一直没出来，说明什么？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:25:00+08:00",
    "updated_at": "2026-03-10T10:25:00+08:00"
  },
  {
    "id": "3qai0000-0000-4000-8000-000000000007",
    "title": "什么是 RAG？它在模拟面试场景里的真实作用是什么？",
    "content": "请解释 RAG 的基本原理，并结合岗位方向、题库、项目案例说明它在模拟面试里解决的具体问题。",
    "direction": "ai",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000007",
    "standard_answer": "RAG 是先检索再生成的方案，用外部知识增强模型上下文，改善回答的相关性和可控性。它不能消除幻觉，但可以让模型更聚焦于真实候选人背景和题库范围。",
    "project_answer_example": "在古法编程里，发起模拟面试时我会按 direction、difficulty、project_case 摘要、题库标签一起做检索，把更贴近候选人经历的题目和追问送给模型。比如一个后端候选人项目里大量涉及幂等、限流、缓存，那首题和追问就会更偏这条线，而不是纯通用八股。",
    "gap_judgement": "候选人常能解释 RAG 概念，但容易把它说成『接了向量库就更聪明』，缺少业务约束与回退策略。",
    "common_pitfalls": "把 RAG 说成消除幻觉；不提召回质量；没有检索失败时的通用题回退。",
    "follow_up_examples": [
      "如果召回结果相关性很差，你会怎么降级？",
      "为什么只做关键词检索可能不够？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:30:00+08:00",
    "updated_at": "2026-03-10T10:30:00+08:00"
  },
  {
    "id": "3qai0000-0000-4000-8000-000000000008",
    "title": "为什么 AI 评分链路要拆成 answer_reviews 和 review_reports 两层？",
    "content": "请结合单题评分与整场复盘两个目标，说明为什么不能让一个大 prompt 一次输出全部结果。",
    "direction": "ai",
    "difficulty": "mid",
    "category_id": "1caa1000-0000-4000-8000-000000000008",
    "standard_answer": "单题评分和整场复盘的目标、输入粒度和输出结构不同。把它们拆成 answer_reviews 与 review_reports 两层，有利于稳定落库、分层调试、独立重算和页面展示。",
    "project_answer_example": "在古法编程里，我会先用 `question + standard_answer + answer_text + project_case_context` 生成单题评分，落到 `answer_reviews`；再把整场 `interview_records` 和评分结果汇总成 `review_reports`。这样如果某一题评分有问题，可以单独重算，不会影响整场复盘结构。",
    "gap_judgement": "候选人容易只谈 prompt 设计，不谈结构化输出、落库映射和错误恢复。",
    "common_pitfalls": "把单题评分和会话总结混成一次调用；输出结构不稳定；页面展示依赖大段自由文本。",
    "follow_up_examples": [
      "如果模型返回的分数字段缺失，该如何兜底？",
      "为什么 study_plans 不直接从 interview_records 生成？"
    ],
    "status": "published",
    "created_at": "2026-03-10T10:35:00+08:00",
    "updated_at": "2026-03-10T10:35:00+08:00"
  }
]
```

## 4.1 question_tag_relations seed

```json
[
  { "question_id": "3qfe0000-0000-4000-8000-000000000001", "tag_id": "2tag0000-0000-4000-8000-000000000001" },
  { "question_id": "3qfe0000-0000-4000-8000-000000000001", "tag_id": "2tag0000-0000-4000-8000-000000000002" },
  { "question_id": "3qfe0000-0000-4000-8000-000000000002", "tag_id": "2tag0000-0000-4000-8000-000000000003" },
  { "question_id": "3qbe0000-0000-4000-8000-000000000003", "tag_id": "2tag0000-0000-4000-8000-000000000001" },
  { "question_id": "3qbe0000-0000-4000-8000-000000000003", "tag_id": "2tag0000-0000-4000-8000-000000000003" },
  { "question_id": "3qbe0000-0000-4000-8000-000000000004", "tag_id": "2tag0000-0000-4000-8000-000000000004" },
  { "question_id": "3qdo0000-0000-4000-8000-000000000005", "tag_id": "2tag0000-0000-4000-8000-000000000003" },
  { "question_id": "3qdo0000-0000-4000-8000-000000000006", "tag_id": "2tag0000-0000-4000-8000-000000000005" },
  { "question_id": "3qai0000-0000-4000-8000-000000000007", "tag_id": "2tag0000-0000-4000-8000-000000000006" },
  { "question_id": "3qai0000-0000-4000-8000-000000000008", "tag_id": "2tag0000-0000-4000-8000-000000000007" }
]
```

---

## 5. project_cases seed

> 当前给出 3 条项目案例，覆盖前端体验优化、后端平台治理、AI 面试产品闭环三个角度。这样既能支撑项目案例页，也能给 interview session 提供多项目语境。

```json
[
  {
    "id": "4pc00000-0000-4000-8000-000000000001",
    "user_id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "title": "AI 模拟面试训练台 MVP",
    "direction": "backend",
    "background": "为了帮助工程师把碎片化题库训练成可表达的面试能力，我主导设计了一套围绕题库、模拟面试、复盘和学习计划的 MVP 产品，希望先跑通最小闭环，再逐步接入更复杂的 AI 能力。",
    "responsibility": "负责需求收敛、数据模型设计、API 草案、面试工作流拆分，以及 AI 评分链路的结构化落库方案。",
    "tech_stack": "Next.js, NestJS, PostgreSQL, Redis（预留）, Docker Compose, OpenAI/LLM API",
    "challenges": "最大挑战是如何把题库、项目案例、模拟面试、逐题评分、整场复盘、学习计划收敛成一条命名一致、边界清楚、可演示的最小链路，避免一开始就做成难以落地的大系统。",
    "optimizations": "把逐题评分统一命名为 answer_reviews，把会话总结统一命名为 review_reports；finish 接口按幂等设计，后续学习计划统一从 review_reports 派生，减少来源歧义。",
    "results": "输出了统一的数据模型、API 设计与业务流程文档，为后续最小后端接口和 Demo 页面开发提供了直接施工依据。",
    "created_at": "2026-03-10T11:00:00+08:00",
    "updated_at": "2026-03-10T11:00:00+08:00"
  },
  {
    "id": "4pc00000-0000-4000-8000-000000000002",
    "user_id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "title": "中后台低代码配置平台重构",
    "direction": "frontend",
    "background": "团队原有的活动配置平台在复杂表单、联动规则和权限控制上维护成本很高，页面首屏慢、组件复用差，需求一多就容易出现状态错乱。",
    "responsibility": "我负责前端架构重构、状态管理分层、表单渲染性能优化，以及关键页面的交互稳定性治理。",
    "tech_stack": "React, TypeScript, Zustand, React Query, Vite, Ant Design",
    "challenges": "核心难点是复杂表单场景下状态既多又碎，如果全放全局 store 会很快失控；同时联动规则多，页面渲染容易抖动。",
    "optimizations": "把临时交互状态、本地表单状态、服务端配置数据、跨页面共享状态分层；对大表单做虚拟分段渲染和异步校验节流，明显降低无意义重渲染。",
    "results": "核心配置页面可维护性提升，新需求交付效率更稳定，复杂页面的输入卡顿和状态覆盖问题显著减少。",
    "created_at": "2026-03-10T11:05:00+08:00",
    "updated_at": "2026-03-10T11:05:00+08:00"
  },
  {
    "id": "4pc00000-0000-4000-8000-000000000003",
    "user_id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "title": "日志与告警最小闭环治理",
    "direction": "devops",
    "background": "团队多个内部服务在问题发生时很难快速判断是接口失败、依赖故障还是任务链路中断，导致排障大量依赖人工 SSH 和日志搜索。",
    "responsibility": "我负责梳理业务关键链路、定义结构化日志字段、补充健康检查与基础告警规则，并推动关键任务链路打通 requestId。",
    "tech_stack": "Nginx, Docker Compose, Node.js, PostgreSQL, Grafana/Loki（可选）, systemd",
    "challenges": "难点不在监控系统搭得多复杂，而在于先定义什么算业务成功、什么算需要告警，以及日志字段是否足够支撑回放。",
    "optimizations": "统一输出 request_id、session_id、user_id、step、duration_ms、status；增加 /health 健康检查和关键任务超时告警；减少只能靠人工猜测定位问题的情况。",
    "results": "业务关键链路的失败可见性提升，面试里也更容易说明自己不是只会部署，而是会做最小稳定性闭环。",
    "created_at": "2026-03-10T11:10:00+08:00",
    "updated_at": "2026-03-10T11:10:00+08:00"
  }
]
```

---

## 6. interview_sessions seed

> 这里给出 1 条完整可演示会话，用于复盘页和学习计划页直连展示。

```json
[
  {
    "id": "5ses0000-0000-4000-8000-000000000001",
    "user_id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "direction": "backend",
    "level": "mid",
    "mode": "mock",
    "status": "finished",
    "started_at": "2026-03-10T19:30:00+08:00",
    "ended_at": "2026-03-10T19:52:00+08:00",
    "created_at": "2026-03-10T19:29:30+08:00",
    "updated_at": "2026-03-10T19:52:00+08:00"
  }
]
```

## 6.1 interview_session_case_relations seed

```json
[
  {
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "project_case_id": "4pc00000-0000-4000-8000-000000000001"
  },
  {
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "project_case_id": "4pc00000-0000-4000-8000-000000000003"
  }
]
```

---

## 7. interview_records seed

> 这 4 轮记录可直接用于模拟面试详情页展示，也足以支撑 answer_reviews 和 review_reports。

```json
[
  {
    "id": "6rec0000-0000-4000-8000-000000000001",
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "question_id": "3qbe0000-0000-4000-8000-000000000003",
    "round_no": 1,
    "question_text": "什么是幂等？为什么 finish 接口必须考虑幂等？",
    "answer_text": "幂等就是一个请求重复执行多次，结果应该一致。像结束面试这种接口，用户可能重复点击，所以要避免重复生成复盘。我会在接口里先查 session 状态，如果已经结束就直接返回。",
    "follow_up_text": "如果 session 已经 finished，但 review_report 还没生成成功，你会怎么兜底？",
    "source_type": "manual",
    "created_at": "2026-03-10T19:33:00+08:00"
  },
  {
    "id": "6rec0000-0000-4000-8000-000000000002",
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "question_id": "3qbe0000-0000-4000-8000-000000000004",
    "round_no": 2,
    "question_text": "事务边界应该怎么划分？",
    "answer_text": "我会把创建会话和绑定项目案例放一个事务里，因为它们必须一起成功。像 finish 之后生成评分和复盘，我不建议全放到一个大事务里，因为里面会有 AI 调用，耗时长，也容易失败。更好的方式是先把会话结束状态落库，再异步生成后续结果。",
    "follow_up_text": "如果 answer_reviews 已经生成，但 review_reports 失败了，前端和后端分别怎么处理？",
    "source_type": "manual",
    "created_at": "2026-03-10T19:37:00+08:00"
  },
  {
    "id": "6rec0000-0000-4000-8000-000000000003",
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "question_id": "3qai0000-0000-4000-8000-000000000008",
    "round_no": 3,
    "question_text": "为什么 AI 评分链路要拆成 answer_reviews 和 review_reports 两层？",
    "answer_text": "我会拆成两层，因为单题评分和整场总结不是一个粒度。单题评分适合结构化落库，整场复盘适合汇总薄弱项和后续建议。这样能分别调 prompt，也更容易重算。",
    "follow_up_text": "如果模型返回的 score 缺了一个字段，你怎么保证落库和页面不炸？",
    "source_type": "mixed",
    "created_at": "2026-03-10T19:42:00+08:00"
  },
  {
    "id": "6rec0000-0000-4000-8000-000000000004",
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "question_id": "3qdo0000-0000-4000-8000-000000000006",
    "round_no": 4,
    "question_text": "为什么这个项目要先做可观测性最小闭环？",
    "answer_text": "因为 AI 项目很多时候不是接口挂了，而是链路中间某一步没产出结果。如果没有 requestId、sessionId 这些日志字段，就很难知道是评分失败、复盘超时还是落库映射错了。Demo 阶段我会先做日志、健康检查和关键链路告警。",
    "follow_up_text": "如果 /health 正常但用户一直看不到 review_report，这时你第一步查什么？",
    "source_type": "manual",
    "created_at": "2026-03-10T19:47:00+08:00"
  }
]
```

---

## 8. answer_reviews seed

> 逐题评分字段与 schema 保持一致，便于后续直接映射详情页卡片。

```json
[
  {
    "id": "7ar00000-0000-4000-8000-000000000001",
    "record_id": "6rec0000-0000-4000-8000-000000000001",
    "accuracy_score": 7.5,
    "depth_score": 6.5,
    "structure_score": 7.0,
    "project_fit_score": 7.5,
    "feedback": "定义准确，也能说出 finish 接口的重复点击场景，说明基本理解到位。薄弱点在于只提到了接口层状态判断，没有展开数据库唯一约束、异步任务去重和失败补偿。",
    "improved_answer": "幂等不是禁止重复请求，而是保证重复请求后的最终结果一致。在这个项目里，finish 接口至少要做三层控制：接口层判断 session 是否已 finished；数据库层保证 `review_reports.session_id` 唯一；异步任务层给评分/复盘任务加去重键。如果第一次请求已把 session 置为 finished，但 review_report 还没生成成功，就返回处理中状态，并允许后台按幂等方式补齐生成结果。",
    "created_at": "2026-03-10T19:53:00+08:00"
  },
  {
    "id": "7ar00000-0000-4000-8000-000000000002",
    "record_id": "6rec0000-0000-4000-8000-000000000002",
    "accuracy_score": 8.0,
    "depth_score": 7.5,
    "structure_score": 8.0,
    "project_fit_score": 8.0,
    "feedback": "能把创建会话和 finish 之后的生成动作分开讨论，事务边界意识较清楚。若能再补一层『失败后前端展示处理中、后端重试或人工补录』会更完整。",
    "improved_answer": "事务边界要围绕必须原子化的写操作来划分。像创建 interview_session 并绑定 project_case 关系，应该放进一个事务；但 finish 后的 AI 评分和复盘生成不应包在长事务里，而应先提交会话结束状态，再通过幂等任务推进 answer_reviews 与 review_reports。这样既避免长事务，也便于失败重试。",
    "created_at": "2026-03-10T19:54:00+08:00"
  },
  {
    "id": "7ar00000-0000-4000-8000-000000000003",
    "record_id": "6rec0000-0000-4000-8000-000000000003",
    "accuracy_score": 8.5,
    "depth_score": 7.5,
    "structure_score": 8.5,
    "project_fit_score": 8.0,
    "feedback": "回答已经抓住分层核心：单题评分和整场复盘目标不同，适合独立落库和重算。还可以进一步补充输出 schema 校验、空字段兜底和页面容错策略。",
    "improved_answer": "answer_reviews 负责逐题结构化评分，review_reports 负责整场总结、薄弱项和下一步动作。拆层后可以分别定义输出 schema，例如单题必须有 4 个评分维度和 feedback，整场必须有 summary、weak_points、highlights、next_actions。即使模型某次返回不完整，也能在单层兜底，不会拖垮整条链路。",
    "created_at": "2026-03-10T19:55:00+08:00"
  },
  {
    "id": "7ar00000-0000-4000-8000-000000000004",
    "record_id": "6rec0000-0000-4000-8000-000000000004",
    "accuracy_score": 8.5,
    "depth_score": 8.0,
    "structure_score": 8.0,
    "project_fit_score": 9.0,
    "feedback": "能明确点出 AI 项目里『接口正常但业务失败』的典型问题，也提到了关键日志字段和基础告警，项目感比较强。若能补充一条具体业务告警阈值，会更像真实落地经验。",
    "improved_answer": "这个项目优先做可观测性最小闭环，是因为最关键的风险不在机器资源，而在工作流中间步骤失效。除了 /health，我会定义业务成功标准，例如 finish 后 60 秒内必须有 review_report；若超时则记录 error log 并触发告警。日志里至少带 request_id、session_id、user_id、step、status、duration_ms，才能快速定位是模型调用、结构化解析还是数据库落库出了问题。",
    "created_at": "2026-03-10T19:56:00+08:00"
  }
]
```

---

## 9. review_reports seed

> 这条会话复盘故意不写成空泛总结，而是写成可直接渲染的结构化结果。

```json
[
  {
    "id": "8rr00000-0000-4000-8000-000000000001",
    "session_id": "5ses0000-0000-4000-8000-000000000001",
    "summary": "本次面试整体表现达到中级后端候选人的基础线，能围绕幂等、事务边界、AI 评分链路分层和可观测性给出较清楚的框架性回答。优势在于能把回答拉回当前项目语境，不是纯背概念。主要短板在于：对失败补偿、兜底状态、数据库唯一约束和业务级告警阈值的描述还不够细，真实落地感略弱。",
    "weak_points": [
      {
        "key": "backend-idempotency-detail",
        "title": "幂等设计细节不够完整",
        "description": "能说出接口层状态判断，但数据库唯一约束、任务去重键、处理中状态返回还不够完整。"
      },
      {
        "key": "workflow-failure-recovery",
        "title": "失败补偿与重试策略表达偏弱",
        "description": "知道不能把 AI 调用包进大事务，但没有进一步说明 answer_reviews 成功、review_reports 失败时的处理策略。"
      },
      {
        "key": "observability-threshold",
        "title": "业务告警阈值缺少量化表达",
        "description": "能说日志字段和健康检查，但缺少例如“finish 后 60 秒未生成 review_report 触发告警”这样的具体规则。"
      }
    ],
    "highlights": [
      "能够把单题评分 answer_reviews 与会话复盘 review_reports 区分开，命名与职责意识清晰。",
      "回答基本都能回到古法编程项目本身，而不是停留在抽象术语。",
      "对事务边界和 AI 工作流拆分有正确直觉，没有把所有动作硬塞进一个大事务。"
    ],
    "improved_answers": [
      {
        "record_id": "6rec0000-0000-4000-8000-000000000001",
        "focus": "补齐幂等三层兜底",
        "suggestion": "把接口层、数据库层、任务层三层控制作为固定答题骨架。"
      },
      {
        "record_id": "6rec0000-0000-4000-8000-000000000004",
        "focus": "增加业务告警阈值",
        "suggestion": "除日志字段外，再举 1 个可量化规则，如 review_report 超时未生成。"
      }
    ],
    "next_actions": [
      "补练 2 轮围绕 finish 幂等与失败补偿的后端问答。",
      "把 review_report 生成失败时的页面状态、后端状态机、重试策略整理成固定话术。",
      "为可观测性回答补 1 份日志字段和告警规则小抄。"
    ],
    "created_at": "2026-03-10T20:00:00+08:00",
    "updated_at": "2026-03-10T20:00:00+08:00"
  }
]
```

---

## 10. study_plans seed

> 学习计划直接承接 `review_reports`，符合当前 API 设计：`POST /api/study-plans/generate` 的请求体重点字段为 `reviewReportId`。

```json
[
  {
    "id": "9sp00000-0000-4000-8000-000000000001",
    "user_id": "7b2a7f10-1f91-4d11-9d1c-100000000001",
    "source_review_report_id": "8rr00000-0000-4000-8000-000000000001",
    "weak_points": [
      "幂等设计缺少数据库唯一约束与任务去重表达",
      "失败补偿链路话术不完整",
      "可观测性回答缺少量化告警规则"
    ],
    "recommendations": [
      {
        "day": 1,
        "type": "question-drill",
        "title": "后端高频题复练：幂等 + 事务边界",
        "tasks": [
          "重答 questions: 3qbe0000-0000-4000-8000-000000000003",
          "重答 questions: 3qbe0000-0000-4000-8000-000000000004",
          "每题补一版 90 秒项目化口语答案"
        ]
      },
      {
        "day": 2,
        "type": "project-expression",
        "title": "补齐失败补偿固定话术",
        "tasks": [
          "围绕 AI 模拟面试训练台 MVP，整理 finish -> answer_reviews -> review_reports 的失败分支",
          "至少写出 3 个状态：processing / partial_ready / failed_retrying"
        ]
      },
      {
        "day": 3,
        "type": "ops-note",
        "title": "可观测性小抄",
        "tasks": [
          "整理日志字段：request_id、session_id、user_id、step、status、duration_ms",
          "补 2 条业务告警规则示例",
          "准备 1 段 60 秒口语化表达"
        ]
      },
      {
        "day": 5,
        "type": "mock-interview",
        "title": "二次模拟面试",
        "tasks": [
          "再发起 1 场 backend / mid / mock 会话",
          "目标：每题都明确说出项目语境 + 失败兜底 + 数据落点"
        ]
      }
    ],
    "status": "active",
    "created_at": "2026-03-10T20:05:00+08:00",
    "updated_at": "2026-03-10T20:05:00+08:00"
  }
]
```

---

## 11. Demo 页面如何使用这批 seed

### 11.1 题库页

- 按 `direction` 过滤四个方向题目
- 列表显示：`title / difficulty / direction / status`
- 详情页显示：
  - `standard_answer`
  - `project_answer_example`
  - `gap_judgement`
  - `common_pitfalls`
  - `follow_up_examples`

### 11.2 项目案例页

- 列表显示：`title / direction / tech_stack`
- 详情展示：`background / responsibility / challenges / optimizations / results`

### 11.3 模拟面试页

- 创建会话时默认使用：
  - `direction=backend`
  - `level=mid`
  - `projectCaseIds=[4pc00000-0000-4000-8000-000000000001, 4pc00000-0000-4000-8000-000000000003]`
- 历史会话详情直接用 4 条 `interview_records` 演示逐轮问答

### 11.4 复盘页

- 逐题卡片来自 `answer_reviews`
- 顶部总结、薄弱项、亮点、下一步动作来自 `review_reports`

### 11.5 学习计划页

- 直接读取 `study_plans[0]`
- 展示 `weak_points + recommendations + status`

---

## 12. 自检

## 12.1 是否与 schema 对齐

已对齐：

- questions 使用 `project_answer_example / gap_judgement / common_pitfalls / follow_up_examples / status`
- project_cases 使用 `background / responsibility / tech_stack / challenges / optimizations / results`
- interview_sessions 使用 `direction / level / mode / status / started_at / ended_at`
- interview_records 使用 `question_id / round_no / question_text / answer_text / follow_up_text / source_type`
- answer_reviews 使用 `accuracy_score / depth_score / structure_score / project_fit_score / feedback / improved_answer`
- review_reports 使用 `summary / weak_points / highlights / improved_answers / next_actions`
- study_plans 使用 `source_review_report_id / weak_points / recommendations / status`

## 12.2 是否与 API 命名一致

已检查：

- 对外链路保持 `answer_reviews / review_reports / study_plans`
- 学习计划来源字段使用 `source_review_report_id`，对应 API 请求字段 `reviewReportId`
- 会话闭环仍可直接映射：
  - `POST /api/interview-sessions`
  - `POST /api/interview-sessions/:id/records`
  - `GET /api/interview-sessions/:id/answer-reviews`
  - `GET /api/interview-sessions/:id/review-report`
  - `POST /api/study-plans/generate`

## 12.3 是否足够支撑 MVP 最小演示闭环

可以，原因如下：

1. **题库可演示**：已有四个方向共 8 条完整题目，且每条都不是只有标题和答案。
2. **项目案例可演示**：已有 3 条项目案例，足够支持项目案例页和项目化表达。
3. **模拟面试可演示**：已有 1 条 finished 会话 + 4 条问答记录，可直接渲染面试过程。
4. **复盘可演示**：已有逐题评分与整场复盘，能展示两层结果差异。
5. **学习计划可演示**：已有从 `review_reports` 派生的计划，可形成闭环终点。

---

## 13. 下一步建议

1. 先把本文档转换成数据库可导入 seed 文件（SQL / Prisma / JSON 任一即可）
2. 后端最小接口优先打通：
   - questions 列表 / 详情
   - project_cases 列表 / 详情
   - interview_sessions 详情
   - answer_reviews 查询
   - review_reports 查询
   - study_plans 查询
3. 前端 Demo 先消费这批静态 seed，再逐步替换成真实接口
