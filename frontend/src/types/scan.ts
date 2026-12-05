export type ScanMode = 'url' | 'json' | 'csv';

export type Severity = 'critical' | 'high' | 'medium' | 'low';

export type FindingCategory =
  | 'pii_email'
  | 'pii_phone'
  | 'pii_government_id'
  | 'secret_api_key'
  | 'high_risk_field'
  | 'form_get_sensitive'
  | 'form_missing_consent'
  | 'missing_privacy_policy'
  | 'other';

export type ScanInput =
  | {
      mode: 'url';
      /** Public http(s) URL */
      url: string;
    }
  | {
      mode: 'json' | 'csv';
      /** Raw JSON or CSV text (processed in-memory only) */
      content: string;
      /** Optional filename hint for pasted/uploaded payloads */
      filename?: string;
    };

export interface FindingLocation {
  /** JSONPath, CSV column name, or CSS/HTML selector */
  pathOrSelector: string;
  /** Optional 1-indexed line or CSV row number */
  lineOrRow?: number;
  /** Redacted preview (e.g. "j***@example.com"), never raw PII */
  redactedPreview?: string;
}

export interface RemediationSnippet {
  /** Deterministic code fix (e.g., masking helper, POST form, consent checkbox) */
  codeFix: string;
  /** Language tag for syntax display (e.g., 'typescript', 'python', 'html') */
  codeLanguage: string;
  /** Ready-to-paste Privacy Notice / disclosure snippet */
  privacyNoticeText: string;
}

export interface FindingBase {
  id: string;
  ruleId: string;
  title: string;
  severity: Severity;
  category: FindingCategory;
  location: FindingLocation;
  /** Plain-English explanation of the privacy/security risk */
  riskExplanation: string;
}

export type Finding = FindingBase &
  (
    | {
        /** True when blurred/locked behind the paywall; remediation must be omitted */
        locked: true;
        remediation?: never;
      }
    | {
        /** False when unlocked or included in the free preview */
        locked: false;
        remediation: RemediationSnippet;
      }
  );

export interface SeverityCounts {
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface ScanReport {
  id: string;
  mode: ScanMode;
  /** Sanitized target label (e.g., domain/URL or "Pasted JSON payload"), never raw PII */
  targetLabel: string;
  createdAt: string;
  /** Privacy Health Score from 0 (worst) to 100 (best) */
  healthScore: number;
  severityCounts: SeverityCounts;
  totalFindings: number;
  unlockedFindingsCount: number;
  isUnlocked: boolean;
  findings: Finding[];
  /** Metadata confirming zero raw-payload retention */
  inMemoryOnly: true;
}
