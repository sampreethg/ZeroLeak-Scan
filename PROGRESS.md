# PROGRESS.md — ZeroLeak-Scan 30-Day Roadmap

## Phase 1: Days 1–7 — Repo Setup, Frontend Architecture & Mock Freemium UI
- [x] **Day 1** — Repo Structure & Spec: Git repo (`frontend/` + `backend/`), `AGENT.md`, `PROGRESS.md`, `.env.example`, and TypeScript types (`ScanInput`, `Finding`, `ScanReport`).
- [x] **Day 2** — Landing Page & Scanner Input UI (`/`, trust badge, `ScannerTabs`, "Try Sample Leak").
- [ ] **Day 3** — Report Dashboard & Locked Paywall UI (`/report/[id]`, score 0–100, severity counts, 2–3 unlocked + blurred findings, dev unlock toggle).
- [ ] **Day 4** — Finding Cards & Copy-Paste Fix UI (`FindingCard` with Code Fix and Privacy Notice Text copy tabs).
- [ ] **Day 5** — SEO Entry Pages & Legal/Policy Pages (`/tools/json-pii-checker`, `/tools/form-privacy-checker`, `/legal/privacy`, `/legal/terms`, `/legal/refunds`).
- [ ] **Day 6** — Responsive Polish, States & Accessibility (empty states, size-limit warnings, skeletons, keyboard/focus, mobile checks).
- [ ] **Day 7** — Checkpoint 1 (`NEED_FROM_USER`): Frontend audit + brand name, pricing tiers, support policy, payment setup preference.

## Phase 2: Days 8–14 — Backend Scanner Engine & Real Detection Logic
- [ ] **Day 8** — Backend Scaffold & Scan API Contract (`/health`, size/timeout limits, SSRF protection, `/api/scan`).
- [ ] **Day 9** — JSON & CSV PII Detector (emails, phones, IDs, secrets, high-risk field names, exact paths/lines).
- [ ] **Day 10** — Webpage Form & Disclosure Checker (forms, GET on sensitive fields, missing consent, missing privacy policy link).
- [ ] **Day 11** — Remediation Generator (deterministic code fixes & privacy notice snippets).
- [ ] **Day 12** — PDF Audit Report Generator (downloadable PDF for unlocked reports).
- [ ] **Day 13** — Frontend-to-Backend Integration (wire `ScannerTabs`, `/report/[id]`, and PDF download).
- [ ] **Day 14** — Checkpoint 2 (`NEED_FROM_USER`): Accuracy/edge-case tests + priority PII/form checks & false-positive review.

## Phase 3: Days 15–21 — Automated Payments, Auth & Zero-Contact Operations
- [ ] **Day 15** — Auth & Self-Serve Account Flow (magic link/OAuth + `/dashboard`).
- [ ] **Day 16** — Payment Integration & Webhook Unlock.
- [ ] **Day 17** — Rate Limiting, Quotas & Abuse Guardrails.
- [ ] **Day 18** — Automated Email Receipts & Failure Handling.
- [ ] **Day 19** — Observability & Privacy Hygiene Audit.
- [ ] **Day 20** — End-to-End Integration & Webhook Dry Runs.
- [ ] **Day 21** — Checkpoint 3 (`NEED_FROM_USER`): Live/test payment keys, webhook secrets, transactional email config.

## Phase 4: Days 22–30 — E2E Testing, Production Deployment & User Feedback Loop
- [ ] **Day 22** — Automated Unit & API Test Suite.
- [ ] **Day 23** — End-to-End Browser & Payment Flow Tests.
- [ ] **Day 24** — Production Deployment & Domain/SSL Check.
- [ ] **Day 25** — SEO Indexing & Soft Launch Assets.
- [ ] **Day 26** — Soft Launch to Early Users.
- [ ] **Day 27** — Silent Feedback Collection & Funnel Analysis.
- [ ] **Day 28** — Bug Fixes & Detection Tuning.
- [ ] **Day 29** — Conversion & Copy Iteration.
- [ ] **Day 30** — Final Release Audit & Next-Cycle Roadmap.
