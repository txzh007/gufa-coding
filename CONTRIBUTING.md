# Contributing

Thanks for contributing to `gufa-coding`.

## Scope

This project is currently in MVP stage. Prefer small, reviewable changes that improve one of these areas:

- interview content quality
- data model / API consistency
- backend MVP endpoints
- frontend MVP flow
- docs and onboarding

## Ground Rules

- Keep changes small and easy to verify.
- Preserve the MVP flow: `questions -> interview session -> review report -> study plan`.
- Match naming already used in the repo, especially `answer_reviews`, `review_reports`, and `study_plans`.
- Do not introduce heavy frameworks or infrastructure unless there is a clear need.
- Update docs when behavior, structure, or setup changes.

## Local Setup

### Backend

```bash
cd backend
npm install
npm start
```

Default: `http://localhost:3010`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Default dev URL: `http://localhost:5177`

## Suggested Workflow

1. Read `README.md` first.
2. Review `12-数据模型草案.md`, `13-API设计草案.md`, and `14-业务流程.md` before changing the MVP flow.
3. Make the smallest change that moves the project forward.
4. Verify manually or with a build/test step.
5. Document follow-up gaps instead of silently expanding scope.

## Pull Request Notes

A good PR should include:

- what changed
- why it was needed
- files touched
- how it was verified
- follow-up work, if any
