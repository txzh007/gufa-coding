import './styles.css';

const apiBase = new URLSearchParams(window.location.search).get('apiBase') || '';

const projectCaseOptions = [
  {
    id: '4pc00000-0000-4000-8000-000000000001',
    title: 'AI 模拟面试训练台 MVP',
    direction: 'backend',
    summary: '围绕题库、模拟面试、复盘和学习计划的 MVP 产品。'
  },
  {
    id: '4pc00000-0000-4000-8000-000000000003',
    title: '日志与告警最小闭环治理',
    direction: 'devops',
    summary: '聚焦 requestId、sessionId、健康检查与关键链路告警。'
  }
];

const state = {
  loading: false,
  error: '',
  questions: [],
  direction: 'all',
  selectedQuestionId: '',
  selectedProjectCaseIds: [projectCaseOptions[0].id],
  level: 'mid',
  mode: 'mock',
  session: null,
  answerDraft: '',
  reviewReport: null,
  answerReviews: [],
  studyPlan: null,
  info: '正在连接后端接口。'
};

const app = document.querySelector('#app');

function getSelectedQuestion() {
  return state.questions.find((item) => item.id === state.selectedQuestionId) || null;
}

function getFilteredQuestions() {
  if (state.direction === 'all') {
    return state.questions;
  }
  return state.questions.filter((item) => item.direction === state.direction);
}

function averageScores(reviews) {
  if (!reviews.length) {
    return null;
  }
  const sum = reviews.reduce(
    (acc, item) => ({
      accuracy: acc.accuracy + item.accuracy_score,
      depth: acc.depth + item.depth_score,
      structure: acc.structure + item.structure_score,
      projectFit: acc.projectFit + item.project_fit_score
    }),
    { accuracy: 0, depth: 0, structure: 0, projectFit: 0 }
  );
  return {
    accuracy: (sum.accuracy / reviews.length).toFixed(1),
    depth: (sum.depth / reviews.length).toFixed(1),
    structure: (sum.structure / reviews.length).toFixed(1),
    projectFit: (sum.projectFit / reviews.length).toFixed(1)
  };
}

async function request(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => ({}));
    throw new Error(payload.error || payload.message || `Request failed: ${response.status}`);
  }

  return response.json();
}

async function bootstrap() {
  state.loading = true;
  render();
  try {
    const questionPayload = await request('/api/questions');
    const questions = Array.isArray(questionPayload) ? questionPayload : questionPayload.list || [];
    state.questions = questions;
    state.selectedQuestionId = questions[0]?.id || '';
    state.info = '题库已加载，可以开始模拟面试。';
  } catch (error) {
    state.error = `题库加载失败：${error.message}`;
  } finally {
    state.loading = false;
    render();
  }
}

async function refreshSessionArtifacts(sessionId) {
  const [session, answerReviews, reviewReport] = await Promise.all([
    request(`/api/interview-sessions/${sessionId}`),
    request(`/api/interview-sessions/${sessionId}/answer-reviews`),
    request(`/api/interview-sessions/${sessionId}/review-report`).catch(() => null)
  ]);

  state.session = session;
  state.answerReviews = answerReviews;
  state.reviewReport = reviewReport;
}

async function handleAction(action) {
  state.error = '';

  try {
    if (action === 'createSession') {
      const question = getSelectedQuestion();
      if (!question) {
        throw new Error('请先选择一条题目');
      }
      state.loading = true;
      render();
      const session = await request('/api/interview-sessions', {
        method: 'POST',
        body: JSON.stringify({
          direction: question.direction,
          level: state.level,
          mode: state.mode,
          projectCaseIds: state.selectedProjectCaseIds
        })
      });
      state.session = session;
      state.answerDraft = '';
      state.answerReviews = [];
      state.reviewReport = null;
      state.studyPlan = null;
      state.info = `已创建会话 ${session.id}，现在可以记录第 1 轮回答。`;
    }

    if (action === 'createRecord') {
      const question = getSelectedQuestion();
      if (!state.session?.id) {
        throw new Error('请先发起一场模拟面试');
      }
      if (!question) {
        throw new Error('当前没有可用题目');
      }
      if (!state.answerDraft.trim()) {
        throw new Error('请先填写你的回答');
      }
      state.loading = true;
      render();
      await request(`/api/interview-sessions/${state.session.id}/records`, {
        method: 'POST',
        body: JSON.stringify({
          questionId: question.id,
          questionText: question.title,
          answerText: state.answerDraft.trim(),
          followUpText: (question.follow_up_examples && question.follow_up_examples[0]) || '',
          sourceType: 'manual'
        })
      });
      await refreshSessionArtifacts(state.session.id);
      state.answerDraft = '';
      state.info = `已记录第 ${state.session.records.length} 轮回答。`;
    }

    if (action === 'finishSession') {
      if (!state.session?.id) {
        throw new Error('请先创建会话');
      }
      state.loading = true;
      render();
      const result = await request(`/api/interview-sessions/${state.session.id}/finish`, {
        method: 'POST'
      });
      await refreshSessionArtifacts(state.session.id);
      state.answerReviews = result.answerReviews;
      state.reviewReport = result.reviewReport;
      state.info = result.idempotent ? '本场面试已存在复盘，直接返回当前结果。' : '复盘已生成，可以继续生成学习计划。';
    }

    if (action === 'generateStudyPlan') {
      if (!state.reviewReport?.id) {
        throw new Error('请先生成复盘');
      }
      state.loading = true;
      render();
      state.studyPlan = await request('/api/study-plans/generate', {
        method: 'POST',
        body: JSON.stringify({
          reviewReportId: state.reviewReport.id
        })
      });
      state.info = `学习计划已生成：${state.studyPlan.id}`;
    }
  } catch (error) {
    state.error = error.message;
  } finally {
    state.loading = false;
    render();
  }
}

function toggleProjectCase(id) {
  if (state.selectedProjectCaseIds.includes(id)) {
    state.selectedProjectCaseIds = state.selectedProjectCaseIds.filter((item) => item !== id);
  } else {
    state.selectedProjectCaseIds = [...state.selectedProjectCaseIds, id];
  }
  render();
}

function render() {
  const filteredQuestions = getFilteredQuestions();
  const selectedQuestion = getSelectedQuestion();
  const sessionRecords = state.session?.records || [];
  const scoreSummary = averageScores(state.answerReviews);

  app.innerHTML = `
    <main class="app-shell ${state.loading ? 'loading' : ''}">
      <section class="hero">
        <div class="hero-grid">
          <div>
            <div class="badge-row">
              <span class="badge">步骤 4 / 前端 P0 页面</span>
              <span class="badge">真实接口优先</span>
            </div>
            <h1>古法编程 MVP 演示台</h1>
            <p>把题库浏览、模拟面试、复盘结果和学习计划收进一条清楚可联调的最小链路。当前前端直连后端接口，项目案例选择暂用前端内置最小数据。</p>
          </div>
          <div class="panel">
            <h3>联调状态</h3>
            <div class="stat-row">
              <span class="stat">API Base: ${apiBase}</span>
              <span class="stat">题目数: ${state.questions.length}</span>
              <span class="stat">记录数: ${sessionRecords.length}</span>
            </div>
            <p class="status-note">${state.info}</p>
            ${state.error ? `<p class="danger">${state.error}</p>` : ''}
          </div>
        </div>
      </section>

      <section class="content-grid">
        <div class="panel">
          <div class="section-head">
            <div>
              <h2>1. 题库列表</h2>
              <p>先从题库里选题，再把当前题目带入模拟面试。</p>
            </div>
            <div>
              <label class="label" for="direction-filter">方向筛选</label>
              <select id="direction-filter">
                <option value="all" ${state.direction === 'all' ? 'selected' : ''}>全部方向</option>
                <option value="frontend" ${state.direction === 'frontend' ? 'selected' : ''}>frontend</option>
                <option value="backend" ${state.direction === 'backend' ? 'selected' : ''}>backend</option>
                <option value="devops" ${state.direction === 'devops' ? 'selected' : ''}>devops</option>
                <option value="ai" ${state.direction === 'ai' ? 'selected' : ''}>ai</option>
              </select>
            </div>
          </div>
          <div class="list">
            ${filteredQuestions.map((question) => `
              <article class="card ${question.id === state.selectedQuestionId ? 'active' : ''}" data-question-id="${question.id}">
                <div class="pill-row">
                  <span class="pill">${question.direction}</span>
                  <span class="pill">${question.difficulty}</span>
                  <span class="pill">${question.status}</span>
                </div>
                <h4>${question.title}</h4>
                <p>${question.content}</p>
              </article>
            `).join('') || '<p class="empty">当前筛选下没有题目。</p>'}
          </div>
        </div>

        <div class="panel">
          <div class="section-head">
            <div>
              <h2>2. 题目浏览</h2>
              <p>展示标准答案、项目化回答示例和追问。</p>
            </div>
            <button class="primary" id="start-from-question" ${selectedQuestion ? '' : 'disabled'}>用这题开始模拟</button>
          </div>
          ${selectedQuestion ? `
            <div class="key-value">
              <section>
                <div class="small">标准答案</div>
                <p>${selectedQuestion.standard_answer}</p>
              </section>
              <section>
                <div class="small">项目化回答示例</div>
                <p>${selectedQuestion.project_answer_example}</p>
              </section>
              <section>
                <div class="small">缺口判断</div>
                <p>${selectedQuestion.gap_judgement}</p>
              </section>
              <section>
                <div class="small">常见误区</div>
                <p>${selectedQuestion.common_pitfalls}</p>
              </section>
              <section>
                <div class="small">追问示例</div>
                <ul>
                  ${(selectedQuestion.follow_up_examples || []).map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </section>
            </div>
          ` : '<p class="empty">请选择一条题目。</p>'}
        </div>
      </section>

      <section class="content-grid">
        <div class="panel">
          <div class="section-head">
            <div>
              <h2>3. 发起模拟面试</h2>
              <p>会话创建走 <code>POST /api/interview-sessions</code>，题目记录走 <code>POST /api/interview-sessions/:id/records</code>。</p>
            </div>
            <div class="pill-row">
              <span class="pill">session: ${state.session?.id || '未创建'}</span>
              <span class="pill">status: ${state.session?.status || 'draft'}</span>
            </div>
          </div>

          <label class="label" for="session-level">候选级别</label>
          <select id="session-level">
            <option value="junior" ${state.level === 'junior' ? 'selected' : ''}>junior</option>
            <option value="mid" ${state.level === 'mid' ? 'selected' : ''}>mid</option>
            <option value="senior" ${state.level === 'senior' ? 'selected' : ''}>senior</option>
          </select>

          <label class="label" for="session-mode">模式</label>
          <select id="session-mode">
            <option value="mock" ${state.mode === 'mock' ? 'selected' : ''}>mock</option>
            <option value="practice" ${state.mode === 'practice' ? 'selected' : ''}>practice</option>
          </select>

          <div class="section-head">
            <div>
              <h3>项目案例选择</h3>
              <p class="small">当前使用前端内置最小数据，后续可替换成真实接口。</p>
            </div>
          </div>
          <div class="list">
            ${projectCaseOptions.map((item) => `
              <article class="card ${state.selectedProjectCaseIds.includes(item.id) ? 'active' : ''}" data-project-case-id="${item.id}">
                <div class="pill-row">
                  <span class="pill">${item.direction}</span>
                </div>
                <h4>${item.title}</h4>
                <p>${item.summary}</p>
              </article>
            `).join('')}
          </div>

          <div class="action-row" style="margin-top: 14px;">
            <button class="primary" id="create-session">发起一场模拟面试</button>
            <button class="secondary" id="finish-session" ${state.session?.id ? '' : 'disabled'}>结束本场面试并生成复盘</button>
          </div>
        </div>

        <div class="panel">
          <div class="section-head">
            <div>
              <h2>4. 记录回答 / 面试过程</h2>
              <p>至少记录 1 轮，就能演示从会话到复盘的真实链路。</p>
            </div>
          </div>

          <label class="label" for="answer-draft">当前回答</label>
          <textarea id="answer-draft" placeholder="把答案拆成：结论 / 风险 / 项目落点 / 兜底策略">${state.answerDraft}</textarea>
          <div class="action-row" style="margin-top: 12px;">
            <button class="primary" id="submit-answer" ${state.session?.status === 'finished' ? 'disabled' : ''}>记录这一轮回答</button>
          </div>

          <div class="section-head" style="margin-top: 18px;">
            <div>
              <h3>本场记录</h3>
              <p class="small">列表来自 <code>GET /api/interview-sessions/:id</code> 的 records。</p>
            </div>
          </div>
          <div class="timeline">
            ${sessionRecords.map((record) => `
              <article class="timeline-item">
                <strong>第 ${record.round_no} 轮 · ${record.question_text}</strong>
                <p>${record.answer_text}</p>
                ${record.follow_up_text ? `<p class="small">追问：${record.follow_up_text}</p>` : ''}
              </article>
            `).join('') || '<p class="empty">还没有面试记录。</p>'}
          </div>
        </div>
      </section>

      <section class="content-grid">
        <div class="panel">
          <div class="section-head">
            <div>
              <h2>5. 查看复盘结果</h2>
              <p>复盘区分逐题评分和整场报告，按钮名称保持直白，不假装完成。</p>
            </div>
            <button class="primary" id="generate-plan" ${state.reviewReport?.id ? '' : 'disabled'}>基于本次复盘生成学习计划</button>
          </div>

          ${scoreSummary ? `
            <div class="score-grid">
              <div class="card"><h4>Accuracy</h4><p>${scoreSummary.accuracy}</p></div>
              <div class="card"><h4>Depth</h4><p>${scoreSummary.depth}</p></div>
              <div class="card"><h4>Structure</h4><p>${scoreSummary.structure}</p></div>
              <div class="card"><h4>Project Fit</h4><p>${scoreSummary.projectFit}</p></div>
            </div>
          ` : '<p class="empty">结束面试后，这里会展示 answer_reviews 汇总。</p>'}

          <div class="list" style="margin-top: 14px;">
            ${state.answerReviews.map((review) => `
              <article class="card">
                <h4>record: ${review.record_id}</h4>
                <p>${review.feedback}</p>
                <p class="small">改进回答：${review.improved_answer}</p>
              </article>
            `).join('')}
          </div>

          ${state.reviewReport ? `
            <div class="key-value" style="margin-top: 18px;">
              <section>
                <div class="small">整场总结</div>
                <p>${state.reviewReport.summary}</p>
              </section>
              <section>
                <div class="small">亮点</div>
                <ul>${state.reviewReport.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>
              </section>
              <section>
                <div class="small">薄弱项</div>
                <ul>${state.reviewReport.weak_points.map((item) => `<li><strong>${item.title}</strong>：${item.description}</li>`).join('')}</ul>
              </section>
              <section>
                <div class="small">下一步动作</div>
                <ul>${state.reviewReport.next_actions.map((item) => `<li>${item}</li>`).join('')}</ul>
              </section>
            </div>
          ` : ''}
        </div>

        <div class="panel">
          <div class="section-head">
            <div>
              <h2>6. 查看学习计划</h2>
              <p>学习计划走 <code>POST /api/study-plans/generate</code>，来源是当前 review report。</p>
            </div>
            <div class="pill-row">
              <span class="pill">plan: ${state.studyPlan?.id || '未生成'}</span>
            </div>
          </div>

          ${state.studyPlan ? `
            <div class="key-value">
              <section>
                <div class="small">薄弱项</div>
                <ul>${state.studyPlan.weak_points.map((item) => `<li>${item}</li>`).join('')}</ul>
              </section>
            </div>
            <div class="plan-grid" style="margin-top: 14px;">
              ${state.studyPlan.recommendations.map((item) => `
                <article class="plan-step">
                  <div class="pill-row"><span class="pill">Day ${item.day}</span><span class="pill">${item.type}</span></div>
                  <h4>${item.title}</h4>
                  <ul>${item.tasks.map((task) => `<li>${task}</li>`).join('')}</ul>
                </article>
              `).join('')}
            </div>
          ` : '<p class="empty">先生成复盘，再生成学习计划。</p>'}
        </div>
      </section>
    </main>
  `;

  document.querySelector('#direction-filter')?.addEventListener('change', (event) => {
    state.direction = event.target.value;
    const nextQuestions = getFilteredQuestions();
    if (!nextQuestions.some((item) => item.id === state.selectedQuestionId)) {
      state.selectedQuestionId = nextQuestions[0]?.id || '';
    }
    render();
  });

  document.querySelector('#session-level')?.addEventListener('change', (event) => {
    state.level = event.target.value;
  });

  document.querySelector('#session-mode')?.addEventListener('change', (event) => {
    state.mode = event.target.value;
  });

  document.querySelector('#answer-draft')?.addEventListener('input', (event) => {
    state.answerDraft = event.target.value;
  });

  document.querySelectorAll('[data-question-id]').forEach((node) => {
    node.addEventListener('click', () => {
      state.selectedQuestionId = node.dataset.questionId;
      render();
    });
  });

  document.querySelectorAll('[data-project-case-id]').forEach((node) => {
    node.addEventListener('click', () => {
      toggleProjectCase(node.dataset.projectCaseId);
    });
  });

  document.querySelector('#start-from-question')?.addEventListener('click', () => handleAction('createSession'));
  document.querySelector('#create-session')?.addEventListener('click', () => handleAction('createSession'));
  document.querySelector('#submit-answer')?.addEventListener('click', () => handleAction('createRecord'));
  document.querySelector('#finish-session')?.addEventListener('click', () => handleAction('finishSession'));
  document.querySelector('#generate-plan')?.addEventListener('click', () => handleAction('generateStudyPlan'));
}

render();
bootstrap();
