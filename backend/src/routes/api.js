import { badRequest, json, methodNotAllowed, notFound, parseRequestUrl, readJson } from '../lib/http.js';
import { service } from '../services/gufaService.js';

function match(pathname, pattern) {
  const pathParts = pathname.split('/').filter(Boolean);
  const patternParts = pattern.split('/').filter(Boolean);
  if (pathParts.length !== patternParts.length) {
    return null;
  }
  const params = {};
  for (let index = 0; index < patternParts.length; index += 1) {
    const patternPart = patternParts[index];
    const pathPart = pathParts[index];
    if (patternPart.startsWith(':')) {
      params[patternPart.slice(1)] = pathPart;
      continue;
    }
    if (patternPart !== pathPart) {
      return null;
    }
  }
  return params;
}

export async function handleApi(req, res) {
  const url = parseRequestUrl(req);
  const { pathname, searchParams } = url;

  if (pathname === '/health') {
    return json(res, 200, { ok: true });
  }

  if (pathname === '/api/questions') {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    return json(res, 200, service.listQuestions(Object.fromEntries(searchParams.entries())));
  }

  const questionParams = match(pathname, '/api/questions/:id');
  if (questionParams) {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    const question = service.getQuestionDetail(questionParams.id);
    return question ? json(res, 200, question) : notFound(res, 'Question not found');
  }

  if (pathname === '/api/interview-sessions') {
    if (req.method !== 'POST') {
      return methodNotAllowed(res);
    }
    const body = await readJson(req);
    if (!body.direction || !body.level) {
      return badRequest(res, 'direction and level are required');
    }
    return json(res, 201, service.createSession(body));
  }

  const sessionParams = match(pathname, '/api/interview-sessions/:id');
  if (sessionParams) {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    const session = service.getSessionDetail(sessionParams.id);
    return session ? json(res, 200, session) : notFound(res, 'Session not found');
  }

  const recordParams = match(pathname, '/api/interview-sessions/:id/records');
  if (recordParams) {
    if (req.method !== 'POST') {
      return methodNotAllowed(res);
    }
    const body = await readJson(req);
    if (!body.questionText || !body.answerText) {
      return badRequest(res, 'questionText and answerText are required');
    }
    const record = service.createRecord(recordParams.id, body);
    return record ? json(res, 201, record) : notFound(res, 'Session not found');
  }

  const answerReviewParams = match(pathname, '/api/interview-sessions/:id/answer-reviews');
  if (answerReviewParams) {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    return json(res, 200, service.listAnswerReviews(answerReviewParams.id));
  }

  const reviewReportParams = match(pathname, '/api/interview-sessions/:id/review-report');
  if (reviewReportParams) {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    const report = service.getReviewReport(reviewReportParams.id);
    return report ? json(res, 200, report) : notFound(res, 'Review report not found');
  }

  const finishParams = match(pathname, '/api/interview-sessions/:id/finish');
  if (finishParams) {
    if (req.method !== 'POST') {
      return methodNotAllowed(res);
    }
    const result = service.finishSession(finishParams.id);
    return result ? json(res, 200, result) : notFound(res, 'Session not found');
  }

  if (pathname === '/api/study-plans') {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    return json(res, 200, service.listStudyPlans());
  }

  if (pathname === '/api/study-plans/generate') {
    if (req.method !== 'POST') {
      return methodNotAllowed(res);
    }
    const body = await readJson(req);
    if (!body.reviewReportId) {
      return badRequest(res, 'reviewReportId is required');
    }
    const plan = service.generateStudyPlan(body);
    return plan ? json(res, 201, plan) : notFound(res, 'Review report not found');
  }

  const planParams = match(pathname, '/api/study-plans/:id');
  if (planParams) {
    if (req.method !== 'GET') {
      return methodNotAllowed(res);
    }
    const plan = service.getStudyPlan(planParams.id);
    return plan ? json(res, 200, plan) : notFound(res, 'Study plan not found');
  }

  return notFound(res);
}
