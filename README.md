# React Code Quality & Automation Goals Project

This repository is a **React + TypeScript** project built to demonstrate your company goal:

> Improve code quality by enforcing advanced linting, optimized bundling, and component-level monitoring, while implementing at least 2 automated workflows (tests/CI/CD checks) that reduce manual review and deployment errors by 30%.

## What this React project includes

### 1) Advanced code quality controls
- Type-aware ESLint rules (TypeScript + React + hooks + accessibility + import hygiene + SonarJS).
- Prettier formatting checks.
- Strict TypeScript configuration with separate `typecheck` step.

### 2) Optimized bundling with guardrails
- Vite production build with explicit vendor chunking.
- Bundle-size budget script (`scripts/check-bundle-size.mjs`) to fail when JS assets exceed the configured threshold.

### 3) Component-level monitoring (React-native approach)
- Uses `React.Profiler` to capture **real render duration**.
- Central metric store tracks:
  - render count,
  - average render duration,
  - last render duration,
  - last update timestamp.
- Live metric panel updates in the UI and supports metric reset.

### 4) Automated workflows (CI/CD)
Two workflows are included:

1. **CI Quality Gate** (`.github/workflows/ci-quality-gate.yml`)
   - Trigger: PR + push to `main`
   - Runs: install, lint, test, build, bundle-size validation.

2. **CD Preview Guard** (`.github/workflows/cd-preview-guard.yml`)
   - Trigger: push to `main` + manual dispatch
   - Runs: full quality gate command and uploads production build artifact.

## Local usage

```bash
npm install
npm run dev
```

Open: `http://localhost:5173`

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run bundle:check
npm run quality:gate
```

## KPI ideas for your goal review
To support the “30% error reduction” target, measure before/after:
- manual review findings per PR,
- PRs blocked by CI checks,
- deployment rollback frequency,
- escaped defects in production.

## Project structure

```text
src/
  components/         # React UI components
  hooks/              # React hooks for metric subscriptions
  lib/                # metric store + monitoring logic + unit tests
  styles/             # app styling
.github/workflows/    # CI/CD workflows
scripts/              # automation scripts (bundle budget check)
```
