import { createId, timestamp } from '../data/seed.js';
import { repo } from '../repositories/gufaRepository.js';

const DEFAULT_USER_ID = '7b2a7f10-1f91-4d11-9d1c-100000000001';

function summarizeRecord(record) {
  const answerLength = record.answer_text.length;
  const accuracy = Math.min(9, Math.max(6.5, Math.round((answerLength / 24) * 10) / 10));
  const depth = record.follow_up_text ? Math.min(8.5, accuracy - 0.3) : accuracy - 0.6;
  const structure = Math.min(9, accuracy + 0.2);
  const projectFit = record.question_id ? Math.min(9, accuracy + 0.1) : accuracy - 0.2;

  return {
    id: createId('answer-review'),
    record_id: record.id,
    accuracy_score: Number(accuracy.toFixed(1)),
    depth_score: Number(depth.toFixed(1)),
    structure_score: Number(structure.toFixed(1)),
    project_fit_score: Number(projectFit.toFixed(1)),
    feedback: `第 ${record.round_no} 轮回答已覆盖核心问题，但还可以再补一层项目化落点和失败兜底。`,
    improved_answer: `${record.answer_text}\n\n补强建议：把答案明确拆成定义/风险/数据落点/兜底策略四段。`,
    created_at: timestamp()
  };
}

function buildReviewReport(sessionId, reviews) {
  const avg = reviews.length
    ? reviews.reduce((sum, item) => sum + item.accuracy_score + item.depth_score + item.structure_score + item.project_fit_score, 0) / (reviews.length * 4)
    : 0;

  return {
    id: createId('review-report'),
    session_id: sessionId,
    summary: avg >= 8
      ? '本次模拟面试已经具备可演示的中级表达骨架，亮点是能把回答拉回项目语境。'
      : '本次模拟面试已经形成最小表达闭环，但还需要补齐项目化细节和失败兜底。',
    weak_points: [
      {
        key: 'project-detail',
        title: '项目化细节还不够稳定',
        description: '回答已经有方向，但需要更固定地落到项目背景、约束和取舍。'
      }
    ],
    highlights: ['已形成 questions -> interview_records -> answer_reviews -> review_reports 的完整闭环。'],
    improved_answers: reviews.slice(0, 2).map((item) => ({
      record_id: item.record_id,
      focus: '补齐结构化表达',
      suggestion: '先讲结论，再补风险、兜底和数据落点。'
    })),
    next_actions: ['按复盘结果生成 study_plan，继续支撑前端 P0 页面联调。'],
    created_at: timestamp(),
    updated_at: timestamp()
  };
}

function buildStudyPlan(reviewReportId, userId, reviewReport) {
  return {
    id: createId('study-plan'),
    user_id: userId,
    source_review_report_id: reviewReportId,
    weak_points: reviewReport.weak_points.map((item) => item.title),
    recommendations: [
      {
        day: 1,
        type: 'question-drill',
        title: '复练本场薄弱项',
        tasks: ['针对 weak_points 再练 2 题，答案都补齐项目语境和兜底策略。']
      },
      {
        day: 3,
        type: 'mock-interview',
        title: '二次模拟面试',
        tasks: ['重新发起一场 mock，会话结束后对比新旧 review_report。']
      }
    ],
    status: 'draft',
    created_at: timestamp(),
    updated_at: timestamp()
  };
}

export const service = {
  listQuestions(query) {
    return repo.listQuestions(query);
  },

  getQuestionDetail(id) {
    return repo.getQuestionById(id);
  },

  createSession(payload) {
    const userId = payload.userId || DEFAULT_USER_ID;
    return repo.createSession({
      userId,
      direction: payload.direction,
      level: payload.level,
      mode: payload.mode || 'mock',
      projectCaseIds: payload.projectCaseIds || []
    });
  },

  getSessionDetail(id) {
    const session = repo.getSessionById(id);
    if (!session) {
      return null;
    }
    const projectCases = repo.listSessionProjectCases(id);
    const records = repo.listSessionRecords(id);
    const answerReviews = repo.listAnswerReviewsBySessionId(id);
    const reviewReport = repo.getReviewReportBySessionId(id);
    return {
      ...session,
      projectCases,
      records,
      answerReviewStatus: answerReviews.length > 0 ? 'ready' : 'pending',
      reviewReportStatus: reviewReport ? 'ready' : 'pending'
    };
  },

  createRecord(sessionId, payload) {
    const session = repo.getSessionById(sessionId);
    if (!session) {
      return null;
    }
    const currentRecords = repo.listSessionRecords(sessionId);
    return repo.createRecord({
      sessionId,
      questionId: payload.questionId,
      roundNo: currentRecords.length + 1,
      questionText: payload.questionText,
      answerText: payload.answerText,
      followUpText: payload.followUpText,
      sourceType: payload.sourceType
    });
  },

  listAnswerReviews(sessionId) {
    return repo.listAnswerReviewsBySessionId(sessionId);
  },

  getReviewReport(sessionId) {
    return repo.getReviewReportBySessionId(sessionId);
  },

  finishSession(sessionId) {
    const session = repo.getSessionById(sessionId);
    if (!session) {
      return null;
    }
    const existingReport = repo.getReviewReportBySessionId(sessionId);
    const records = repo.listSessionRecords(sessionId);
    if (session.status === 'finished' && existingReport) {
      return {
        session,
        answerReviews: repo.listAnswerReviewsBySessionId(sessionId),
        reviewReport: existingReport,
        idempotent: true
      };
    }

    for (const record of records) {
      const review = summarizeRecord(record);
      repo.createOrReplaceAnswerReview(review);
    }

    const answerReviews = repo.listAnswerReviewsBySessionId(sessionId);
    const reviewReport = existingReport || repo.createOrReplaceReviewReport(buildReviewReport(sessionId, answerReviews));
    const finishedSession = repo.updateSessionFinished(sessionId);

    return {
      session: finishedSession,
      answerReviews,
      reviewReport,
      idempotent: false
    };
  },

  listStudyPlans() {
    return repo.listStudyPlans();
  },

  getStudyPlan(id) {
    return repo.getStudyPlanById(id);
  },

  generateStudyPlan(payload) {
    const finalReport = repo.getReviewReportById(payload.reviewReportId);
    if (!finalReport) {
      return null;
    }
    const existingPlan = repo.findStudyPlanByReviewReportId(finalReport.id);
    if (existingPlan) {
      return existingPlan;
    }
    const session = repo.getSessionById(finalReport.session_id);
    const userId = session?.user_id || DEFAULT_USER_ID;
    return repo.createStudyPlan(buildStudyPlan(finalReport.id, userId, finalReport));
  }
};
