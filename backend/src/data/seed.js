const now = () => new Date().toISOString();

export const seed = {
  users: [
    {
      id: '7b2a7f10-1f91-4d11-9d1c-100000000001',
      name: 'Tan Demo',
      email: 'tan.demo@gufa.local',
      created_at: '2026-03-10T09:00:00+08:00',
      updated_at: '2026-03-10T09:00:00+08:00'
    }
  ],
  question_categories: [
    { id: '1caa1000-0000-4000-8000-000000000001', name: 'JavaScript 与浏览器机制', direction: 'frontend' },
    { id: '1caa1000-0000-4000-8000-000000000003', name: '接口设计与一致性', direction: 'backend' },
    { id: '1caa1000-0000-4000-8000-000000000006', name: '日志监控与稳定性', direction: 'devops' },
    { id: '1caa1000-0000-4000-8000-000000000008', name: 'AI 评分与工作流', direction: 'ai' }
  ],
  questions: [
    {
      id: '3qfe0000-0000-4000-8000-000000000001',
      title: '什么是事件循环（Event Loop），它为什么会影响流式面试页面的交互体验？',
      content: '请解释 JavaScript 的事件循环机制，并结合真实项目说明它为什么会影响输入框响应、流式输出渲染和自动滚动等交互。',
      direction: 'frontend',
      difficulty: 'mid',
      category_id: '1caa1000-0000-4000-8000-000000000001',
      standard_answer: '事件循环的核心是同步任务先进入调用栈执行，异步回调在条件满足后进入任务队列，等待调用栈清空再调度。',
      project_answer_example: '在古法编程的模拟面试页里，我把输入框状态、流式回答片段、自动滚动触发拆成不同状态源。',
      gap_judgement: '候选人通常能说出事件循环定义，但容易停在概念层。',
      common_pitfalls: '只会背宏任务和微任务；把所有状态混进一个 store。',
      follow_up_examples: ['Promise 回调和 setTimeout 谁先执行，为什么？', '如果流式返回很快，自动滚动为什么会抖动？'],
      status: 'published',
      created_at: '2026-03-10T10:00:00+08:00',
      updated_at: '2026-03-10T10:00:00+08:00'
    },
    {
      id: '3qbe0000-0000-4000-8000-000000000003',
      title: '什么是幂等？为什么 finish 接口必须考虑幂等？',
      content: '请解释幂等的含义，并结合模拟面试结束接口说明如果不做幂等会出现什么问题。',
      direction: 'backend',
      difficulty: 'mid',
      category_id: '1caa1000-0000-4000-8000-000000000003',
      standard_answer: '幂等指同一请求执行一次和执行多次，最终结果一致。',
      project_answer_example: '我会先检查 session 状态，如果已是 finished 就直接返回当前结果。',
      gap_judgement: '候选人容易忽略数据库唯一约束和任务去重。',
      common_pitfalls: '只写 if 判断，不加唯一约束；不区分同步返回和异步生成。',
      follow_up_examples: ['如果 finish 第一次已把 session 改成 finished，但 review_report 还没生成成功，该怎么处理？'],
      status: 'published',
      created_at: '2026-03-10T10:10:00+08:00',
      updated_at: '2026-03-10T10:10:00+08:00'
    },
    {
      id: '3qdo0000-0000-4000-8000-000000000006',
      title: '为什么这个项目要先做可观测性最小闭环？',
      content: '请结合 AI 面试与复盘链路，说明日志、健康检查和基础告警为什么比复杂监控大盘更先做。',
      direction: 'devops',
      difficulty: 'mid',
      category_id: '1caa1000-0000-4000-8000-000000000006',
      standard_answer: '先具备发现问题、定位问题、回看问题的能力。',
      project_answer_example: '先给请求链路补 request_id、session_id、user_id、step 这些结构化日志字段。',
      gap_judgement: '候选人常把回答停在机器监控层。',
      common_pitfalls: '只监控机器指标；没有结构化日志字段。',
      follow_up_examples: ['健康检查通过但 review_report 一直没出来，说明什么？'],
      status: 'published',
      created_at: '2026-03-10T10:25:00+08:00',
      updated_at: '2026-03-10T10:25:00+08:00'
    },
    {
      id: '3qai0000-0000-4000-8000-000000000008',
      title: '为什么 AI 评分链路要拆成 answer_reviews 和 review_reports 两层？',
      content: '请结合单题评分与整场复盘两个目标，说明为什么不能让一个大 prompt 一次输出全部结果。',
      direction: 'ai',
      difficulty: 'mid',
      category_id: '1caa1000-0000-4000-8000-000000000008',
      standard_answer: '单题评分和整场复盘的目标、输入粒度和输出结构不同。',
      project_answer_example: '我会先落 answer_reviews，再汇总成 review_reports。',
      gap_judgement: '候选人容易只谈 prompt 设计，不谈结构化输出。',
      common_pitfalls: '把单题评分和会话总结混成一次调用。',
      follow_up_examples: ['如果模型返回的分数字段缺失，该如何兜底？'],
      status: 'published',
      created_at: '2026-03-10T10:35:00+08:00',
      updated_at: '2026-03-10T10:35:00+08:00'
    }
  ],
  project_cases: [
    {
      id: '4pc00000-0000-4000-8000-000000000001',
      user_id: '7b2a7f10-1f91-4d11-9d1c-100000000001',
      title: 'AI 模拟面试训练台 MVP',
      direction: 'backend',
      background: '围绕题库、模拟面试、复盘和学习计划的 MVP 产品。',
      responsibility: '负责需求收敛、数据模型设计、API 草案和 AI 评分链路结构化落库。',
      tech_stack: 'Next.js, NestJS, PostgreSQL, Docker Compose',
      challenges: '把多个模块收敛成一条可演示最小链路。',
      optimizations: '统一 answer_reviews、review_reports、study_plans 命名。',
      results: '为最小接口和 Demo 页面提供直接施工依据。',
      created_at: '2026-03-10T11:00:00+08:00',
      updated_at: '2026-03-10T11:00:00+08:00'
    },
    {
      id: '4pc00000-0000-4000-8000-000000000003',
      user_id: '7b2a7f10-1f91-4d11-9d1c-100000000001',
      title: '日志与告警最小闭环治理',
      direction: 'devops',
      background: '多个内部服务问题发生时很难快速判断断点。',
      responsibility: '梳理关键链路、定义结构化日志、补健康检查与基础告警。',
      tech_stack: 'Node.js, PostgreSQL, Docker Compose',
      challenges: '先定义什么算业务成功和需要告警。',
      optimizations: '统一 request_id、session_id、user_id、step、status、duration_ms。',
      results: '业务关键链路失败可见性提升。',
      created_at: '2026-03-10T11:10:00+08:00',
      updated_at: '2026-03-10T11:10:00+08:00'
    }
  ],
  interview_sessions: [
    {
      id: '5ses0000-0000-4000-8000-000000000001',
      user_id: '7b2a7f10-1f91-4d11-9d1c-100000000001',
      direction: 'backend',
      level: 'mid',
      mode: 'mock',
      status: 'finished',
      started_at: '2026-03-10T19:30:00+08:00',
      ended_at: '2026-03-10T19:52:00+08:00',
      created_at: '2026-03-10T19:29:30+08:00',
      updated_at: '2026-03-10T19:52:00+08:00'
    }
  ],
  interview_session_case_relations: [
    { session_id: '5ses0000-0000-4000-8000-000000000001', project_case_id: '4pc00000-0000-4000-8000-000000000001' },
    { session_id: '5ses0000-0000-4000-8000-000000000001', project_case_id: '4pc00000-0000-4000-8000-000000000003' }
  ],
  interview_records: [
    {
      id: '6rec0000-0000-4000-8000-000000000001',
      session_id: '5ses0000-0000-4000-8000-000000000001',
      question_id: '3qbe0000-0000-4000-8000-000000000003',
      round_no: 1,
      question_text: '什么是幂等？为什么 finish 接口必须考虑幂等？',
      answer_text: '幂等就是一个请求重复执行多次，结果应该一致。像结束面试这种接口，用户可能重复点击，所以要避免重复生成复盘。',
      follow_up_text: '如果 session 已经 finished，但 review_report 还没生成成功，你会怎么兜底？',
      source_type: 'manual',
      created_at: '2026-03-10T19:33:00+08:00'
    },
    {
      id: '6rec0000-0000-4000-8000-000000000002',
      session_id: '5ses0000-0000-4000-8000-000000000001',
      question_id: '3qai0000-0000-4000-8000-000000000008',
      round_no: 2,
      question_text: '为什么 AI 评分链路要拆成 answer_reviews 和 review_reports 两层？',
      answer_text: '我会拆成两层，因为单题评分和整场总结不是一个粒度。单题评分适合结构化落库，整场复盘适合汇总薄弱项和后续建议。',
      follow_up_text: '如果模型返回的 score 缺了一个字段，你怎么保证落库和页面不炸？',
      source_type: 'mixed',
      created_at: '2026-03-10T19:42:00+08:00'
    }
  ],
  answer_reviews: [
    {
      id: '7ar00000-0000-4000-8000-000000000001',
      record_id: '6rec0000-0000-4000-8000-000000000001',
      accuracy_score: 7.5,
      depth_score: 6.5,
      structure_score: 7,
      project_fit_score: 7.5,
      feedback: '定义准确，也能说出 finish 接口的重复点击场景。',
      improved_answer: 'finish 接口至少要做接口层、数据库层、任务层三层幂等控制。',
      created_at: '2026-03-10T19:53:00+08:00'
    },
    {
      id: '7ar00000-0000-4000-8000-000000000002',
      record_id: '6rec0000-0000-4000-8000-000000000002',
      accuracy_score: 8.5,
      depth_score: 7.5,
      structure_score: 8.5,
      project_fit_score: 8,
      feedback: '已经抓住分层核心。',
      improved_answer: 'answer_reviews 负责逐题结构化评分，review_reports 负责整场总结。',
      created_at: '2026-03-10T19:55:00+08:00'
    }
  ],
  review_reports: [
    {
      id: '8rr00000-0000-4000-8000-000000000001',
      session_id: '5ses0000-0000-4000-8000-000000000001',
      summary: '本次面试达到中级后端候选人的基础线，能围绕幂等和 AI 评分链路给出清楚框架。',
      weak_points: [
        {
          key: 'backend-idempotency-detail',
          title: '幂等设计细节不够完整',
          description: '能说接口层状态判断，但数据库唯一约束、任务去重键还不够完整。'
        }
      ],
      highlights: ['能把 answer_reviews 与 review_reports 区分开。'],
      improved_answers: [
        {
          record_id: '6rec0000-0000-4000-8000-000000000001',
          focus: '补齐幂等三层兜底',
          suggestion: '把接口层、数据库层、任务层三层控制作为固定答题骨架。'
        }
      ],
      next_actions: ['补练 2 轮围绕 finish 幂等与失败补偿的后端问答。'],
      created_at: '2026-03-10T20:00:00+08:00',
      updated_at: '2026-03-10T20:00:00+08:00'
    }
  ],
  study_plans: [
    {
      id: '9sp00000-0000-4000-8000-000000000001',
      user_id: '7b2a7f10-1f91-4d11-9d1c-100000000001',
      source_review_report_id: '8rr00000-0000-4000-8000-000000000001',
      weak_points: ['幂等设计缺少数据库唯一约束与任务去重表达'],
      recommendations: [
        {
          day: 1,
          type: 'question-drill',
          title: '后端高频题复练：幂等 + 事务边界',
          tasks: ['重答 questions: 3qbe0000-0000-4000-8000-000000000003']
        }
      ],
      status: 'active',
      created_at: '2026-03-10T20:05:00+08:00',
      updated_at: '2026-03-10T20:05:00+08:00'
    }
  ]
};

export const store = structuredClone(seed);

let sequence = 1000;

export function createId(prefix) {
  sequence += 1;
  return `${prefix}-${sequence}`;
}

export function touch(entity) {
  entity.updated_at = now();
  return entity;
}

export function timestamp() {
  return now();
}
