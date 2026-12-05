# AGENT.md — ZeroLeak-Scan Engineering & Privacy Rules

## 1. Mission & Product Overview
ZeroLeak-Scan is a zero-contact, privacy-first freemium scanner that detects PII leaks, exposed secrets, and risky web form/disclosure patterns in JSON/CSV payloads and public webpage URLs.

## 2. Confirmed Stack & Repository Layout
- **Frontend**: Next.js (App Router) + TypeScript + Tailwind CSS (`frontend/`)
- **Backend**: FastAPI (Python 3.11+) (`backend/`)
- **Workflow**: One roadmap day per session; commit locally at the end of each day.

```
ZeroLeak-Scan/
├── AGENT.md                  # Agent & engineering guidelines (this file)
├── PROGRESS.md               # 30-day execution tracker
├── .env.example              # Root environment template
├── .gitignore
├── frontend/                 # Next.js (App Router) + TypeScript + Tailwind CSS
│   ├── .env.example
│   └── src/
│       └── types/
│           └── scan.ts       # Canonical ScanInput, Finding, ScanReport types
└── backend/                  # FastAPI (Python) scanner API service (Day 8+)
    ├── .env.example
    └── README.md
```

## 3. Non-Negotiable Privacy & Security Rules
1. **Zero Raw-Payload Retention**: Never persist raw pasted JSON/CSV payloads, raw PII values, or auth tokens to disk, databases, or structured logs. Scans run in-memory; only anonymized metadata (score, severity counts, rule IDs, timestamps) may be stored for user history.
2. **SSRF Protection**: All URL scans must validate schemes (`http://` or `https://` only), resolve DNS before connecting, and block loopback (`127.0.0.0/8`, `::1`), private/link-local ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `fc00::/7`, `fe80::/10`), and cloud metadata endpoints.
3. **Strict Input Caps & Timeouts**: Enforce payload size limits, URL fetch timeouts, and redirect caps on every scan endpoint.
4. **Paywall & Dev-Flag Safety**: Keep `NEXT_PUBLIC_ENABLE_DEV_UNLOCK=false` in `.env.example`, guard any dev-only unlock toggle with `process.env.NODE_ENV !== 'production'`, and strip `remediation` from `locked: true` findings on the backend before serializing responses.
5. **Zero-Contact Operations**: Legal, refund, and onboarding copy must clearly state self-serve usage (no manual email/phone support) and non-legal-advice disclaimers.
6. **Code Quality**: Keep `ScanInput`, `Finding`, and `ScanReport` schemas synchronized between `frontend/` and `backend/`. Never commit `.env*` files or secrets.
