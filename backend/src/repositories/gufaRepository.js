import { createId, store, timestamp } from '../data/seed.js';

function clone(value) {
  return structuredClone(value);
}

export const repo = {
  listQuestions(filters = {}) {
    let items = store.questions.filter((item) => item.status !== 'archived');
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      items = items.filter((item) => `${item.title} ${item.content}`.toLowerCase().includes(keyword));
    }
    if (filters.direction) {
      items = items.filter((item) => item.direction === filters.direction);
    }
    if (filters.difficulty) {
      items = items.filter((item) => item.difficulty === filters.difficulty);
    }
    const page = Number(filters.page || 1);
    const pageSize = Number(filters.pageSize || 10);
    const total = items.length;
    const start = (page - 1) * pageSize;
    return clone({
      list: items.slice(start, start + pageSize),
      pagination: { page, pageSize, total }
    });
  },

  getQuestionById(id) {
    return clone(store.questions.find((item) => item.id === id) || null);
  },

  listProjectCasesByIds(ids = []) {
    return clone(store.project_cases.filter((item) => ids.includes(item.id)));
  },

  getSessionById(id) {
    return clone(store.interview_sessions.find((item) => item.id === id) || null);
  },

  createSession(input) {
    const createdAt = timestamp();
    const session = {
      id: createId('session'),
      user_id: input.userId,
      direction: input.direction,
      level: input.level,
      mode: input.mode || 'mock',
      status: 'in_progress',
      started_at: createdAt,
      ended_at: null,
      created_at: createdAt,
      updated_at: createdAt
    };
    store.interview_sessions.push(session);
    for (const projectCaseId of input.projectCaseIds || []) {
      store.interview_session_case_relations.push({
        session_id: session.id,
        project_case_id: projectCaseId
      });
    }
    return clone(session);
  },

  listSessionProjectCases(sessionId) {
    const ids = store.interview_session_case_relations
      .filter((item) => item.session_id === sessionId)
      .map((item) => item.project_case_id);
    return clone(store.project_cases.filter((item) => ids.includes(item.id)));
  },

  listSessionRecords(sessionId) {
    return clone(
      store.interview_records
        .filter((item) => item.session_id === sessionId)
        .sort((a, b) => a.round_no - b.round_no)
    );
  },

  createRecord(input) {
    const record = {
      id: createId('record'),
      session_id: input.sessionId,
      question_id: input.questionId || null,
      round_no: input.roundNo,
      question_text: input.questionText,
      answer_text: input.answerText,
      follow_up_text: input.followUpText || null,
      source_type: input.sourceType || 'manual',
      created_at: timestamp()
    };
    store.interview_records.push(record);
    return clone(record);
  },

  listAnswerReviewsBySessionId(sessionId) {
    const recordIds = store.interview_records
      .filter((item) => item.session_id === sessionId)
      .map((item) => item.id);
    return clone(store.answer_reviews.filter((item) => recordIds.includes(item.record_id)));
  },

  createOrReplaceAnswerReview(review) {
    const index = store.answer_reviews.findIndex((item) => item.record_id === review.record_id);
    if (index >= 0) {
      store.answer_reviews[index] = review;
    } else {
      store.answer_reviews.push(review);
    }
    return clone(review);
  },

  getReviewReportBySessionId(sessionId) {
    return clone(store.review_reports.find((item) => item.session_id === sessionId) || null);
  },

  getReviewReportById(id) {
    return clone(store.review_reports.find((item) => item.id === id) || null);
  },

  createOrReplaceReviewReport(report) {
    const index = store.review_reports.findIndex((item) => item.session_id === report.session_id);
    if (index >= 0) {
      store.review_reports[index] = report;
    } else {
      store.review_reports.push(report);
    }
    return clone(report);
  },

  listStudyPlans() {
    return clone(store.study_plans);
  },

  getStudyPlanById(id) {
    return clone(store.study_plans.find((item) => item.id === id) || null);
  },

  findStudyPlanByReviewReportId(reviewReportId) {
    return clone(store.study_plans.find((item) => item.source_review_report_id === reviewReportId) || null);
  },

  createStudyPlan(plan) {
    store.study_plans.push(plan);
    return clone(plan);
  },

  updateSessionFinished(sessionId) {
    const session = store.interview_sessions.find((item) => item.id === sessionId);
    if (!session) {
      return null;
    }
    session.status = 'finished';
    session.ended_at = timestamp();
    session.updated_at = session.ended_at;
    return clone(session);
  }
};
