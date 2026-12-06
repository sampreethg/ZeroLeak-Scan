import type { Finding, ScanInput, ScanReport } from '@/types/scan';

// Temporary mock-mode plumbing only; replace with in-memory state / API fetch on Day 13.
const REPORT_STORAGE_PREFIX = 'zeroleak_report_';

function sanitizeTargetLabel(input: ScanInput): string {
  if (input.mode !== 'url') {
    return input.filename?.trim() || `Pasted ${input.mode.toUpperCase()} payload`;
  }
  try {
    const parsed = new URL(input.url);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return input.url.split(/[?#]/)[0];
  }
}

function createMockFindings(input: ScanInput): Finding[] {
  if (input.mode === 'url') {
    return [
      {
        id: 'f-url-1',
        ruleId: 'FORM_GET_SENSITIVE',
        title: 'Sensitive fields submitted over HTTP GET',
        severity: 'critical',
        category: 'form_get_sensitive',
        location: {
          pathOrSelector: 'form#signup-form[method="GET"]',
          lineOrRow: 42,
        },
        riskExplanation:
          'Submitting email or phone fields with method="GET" appends user PII directly into browser history, server access logs, and Referer headers.',
        locked: false,
        remediation: {
          codeLanguage: 'html',
          codeFix: `<form id="signup-form" action="/api/signup" method="POST" autocomplete="on">\n  <input type="email" name="email" required />\n  <!-- Add CSRF token hidden field server-side -->\n</form>`,
          privacyNoticeText:
            'We transmit your contact details securely over HTTPS POST and do not append personal data to page URLs.',
        },
      },
      {
        id: 'f-url-2',
        ruleId: 'FORM_MISSING_CONSENT',
        title: 'Data collection form lacks explicit consent checkbox',
        severity: 'high',
        category: 'form_missing_consent',
        location: {
          pathOrSelector: 'form#signup-form',
          lineOrRow: 48,
        },
        riskExplanation:
          'Collecting personal contact details without an unchecked consent control or clear purpose notice creates compliance risk under GDPR and DPDP.',
        locked: false,
        remediation: {
          codeLanguage: 'html',
          codeFix: `<label class="flex items-start gap-2 text-sm">\n  <input type="checkbox" name="privacy_consent" required />\n  <span>I agree to the <a href="/privacy">Privacy Policy</a> and consent to processing my inquiry.</span>\n</label>`,
          privacyNoticeText:
            'By submitting this form, you consent to our processing of your details solely to respond to your request, as described in our Privacy Policy.',
        },
      },
      {
        id: 'f-url-3',
        ruleId: 'MISSING_PRIVACY_POLICY_LINK',
        title: 'No visible Privacy Policy link near form or footer',
        severity: 'medium',
        category: 'missing_privacy_policy',
        location: {
          pathOrSelector: 'footer, form#signup-form',
          lineOrRow: 118,
        },
        riskExplanation:
          'Visitors cannot verify how their submitted data is stored, retained, or deleted before submitting the form.',
        locked: true,
      },
      {
        id: 'f-url-4',
        ruleId: 'HIGH_RISK_AUTOCOMPLETE_OFF',
        title: 'Sensitive input lacks explicit autocomplete/inputmode attributes',
        severity: 'low',
        category: 'high_risk_field',
        location: {
          pathOrSelector: 'input[name="phone"]',
          lineOrRow: 55,
        },
        riskExplanation:
          'Missing semantic input attributes increases accidental mis-entry and weakens browser credential hygiene.',
        locked: true,
      },
    ];
  }

  const isCsv = input.mode === 'csv';
  return [
    {
      id: 'f-data-1',
      ruleId: 'SECRET_API_KEY_EXPOSED',
      title: 'Live-formatted API key or token detected in payload',
      severity: 'critical',
      category: 'secret_api_key',
      location: {
        pathOrSelector: isCsv ? 'column: api_key' : '$.webhook_secret',
        lineOrRow: isCsv ? 2 : 12,
        redactedPreview: 'sk_live_****8899',
      },
      riskExplanation:
        'Unmasked API secrets in exported payloads or client responses can be replayed by anyone with read access to logs, caches, or browser dev tools.',
      locked: false,
      remediation: {
        codeLanguage: 'typescript',
        codeFix: `export function redactSecret(value: string): string {\n  if (value.length <= 8) return '********';\n  return \`\${value.slice(0, 7)}****\${value.slice(-4)}\`;\n}`,
        privacyNoticeText:
          'API credentials and webhook secrets are stripped from client-facing payloads and never included in diagnostic exports.',
      },
    },
    {
      id: 'f-data-2',
      ruleId: 'PII_EMAIL_EXPOSED',
      title: 'Unmasked personal email addresses detected',
      severity: 'high',
      category: 'pii_email',
      location: {
        pathOrSelector: isCsv ? 'column: email' : '$.users[0].email',
        lineOrRow: isCsv ? 2 : 6,
        redactedPreview: 'a***@example.com',
      },
      riskExplanation:
        'Exposing raw email addresses in shared JSON/CSV exports enables phishing, credential stuffing, and unauthorized profiling.',
      locked: false,
      remediation: {
        codeLanguage: 'typescript',
        codeFix: `export function maskEmail(email: string): string {\n  const [local, domain] = email.split('@');\n  if (!local || !domain) return '***';\n  return \`\${local[0]}***@\${domain}\`;\n}`,
        privacyNoticeText:
          'Email addresses are masked in operational exports and restricted to authorized account-recovery workflows.',
      },
    },
    {
      id: 'f-data-3',
      ruleId: 'PII_GOVERNMENT_ID',
      title: 'Potential government / tax ID pattern detected',
      severity: 'critical',
      category: 'pii_government_id',
      location: {
        pathOrSelector: isCsv ? 'column: tax_id' : '$.users[0].pan_number',
        lineOrRow: isCsv ? 2 : 9,
        redactedPreview: 'ABC****34F',
      },
      riskExplanation:
        'Tax and national identification numbers carry severe identity-theft impact and strict regulatory breach-notification obligations.',
      locked: true,
    },
    {
      id: 'f-data-4',
      ruleId: 'PII_PHONE_EXPOSED',
      title: 'Unmasked phone numbers in export payload',
      severity: 'medium',
      category: 'pii_phone',
      location: {
        pathOrSelector: isCsv ? 'column: phone' : '$.users[0].phone',
        lineOrRow: isCsv ? 2 : 7,
        redactedPreview: '+91-******3210',
      },
      riskExplanation:
        'Plaintext phone numbers in analytics or support exports expose users to SIM-swap and SMS phishing attacks.',
      locked: true,
    },
  ];
}

export function runMockScan(input: ScanInput): ScanReport {
  const id = `scan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const findings = createMockFindings(input);

  const severityCounts = findings.reduce(
    (acc, finding) => {
      acc[finding.severity] += 1;
      return acc;
    },
    { critical: 0, high: 0, medium: 0, low: 0 }
  );

  const penalty =
    severityCounts.critical * 24 +
    severityCounts.high * 14 +
    severityCounts.medium * 8 +
    severityCounts.low * 3;
  const healthScore = Math.max(8, Math.min(100, 100 - penalty));

  const targetLabel = sanitizeTargetLabel(input);

  const report: ScanReport = {
    id,
    mode: input.mode,
    targetLabel,
    createdAt: new Date().toISOString(),
    healthScore,
    severityCounts,
    totalFindings: findings.length,
    unlockedFindingsCount: findings.filter((f) => !f.locked).length,
    isUnlocked: false,
    findings,
    inMemoryOnly: true,
  };

  if (typeof window !== 'undefined') {
    try {
      window.sessionStorage.setItem(`${REPORT_STORAGE_PREFIX}${id}`, JSON.stringify(report));
    } catch {
      // Ignore storage quota errors in mock mode
    }
  }

  return report;
}

export function getMockReport(id: string): ScanReport | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(`${REPORT_STORAGE_PREFIX}${id}`);
    return raw ? (JSON.parse(raw) as ScanReport) : null;
  } catch {
    return null;
  }
}
