'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileJson,
  FileSpreadsheet,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import type { ScanInput, ScanMode } from '@/types/scan';
import { getSampleForMode } from '@/lib/sampleLeaks';
import { runMockScan } from '@/lib/mockScanner';

const MAX_PAYLOAD_BYTES = 524_288; // 512 KB

const TABS: { id: ScanMode; label: string; icon: typeof Globe; hint: string }[] = [
  {
    id: 'url',
    label: 'Scan URL',
    icon: Globe,
    hint: 'Check public web forms, GET leaks, consent checkboxes, and privacy links.',
  },
  {
    id: 'json',
    label: 'Paste JSON',
    icon: FileJson,
    hint: 'Detect unmasked emails, phones, IDs, and API secrets in API responses.',
  },
  {
    id: 'csv',
    label: 'Paste CSV',
    icon: FileSpreadsheet,
    hint: 'Audit exported spreadsheets for raw PII columns before sharing.',
  },
];

export function ScannerTabs({ initialMode = 'url' }: { initialMode?: ScanMode }) {
  const router = useRouter();
  const [mode, setMode] = useState<ScanMode>(initialMode);
  const [urlValue, setUrlValue] = useState('');
  const [textValue, setTextValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const payloadBytes = new Blob([textValue]).size;
  const activeTab = TABS.find((t) => t.id === mode) ?? TABS[0];

  function handleModeChange(nextMode: ScanMode) {
    setMode(nextMode);
    setError(null);
  }

  function handleTrySample() {
    setError(null);
    const sample = getSampleForMode(mode);
    if (mode === 'url') {
      setUrlValue(sample);
    } else {
      setTextValue(sample);
    }
  }

  function buildScanInput(): ScanInput | null {
    if (mode === 'url') {
      const trimmed = urlValue.trim();
      if (!trimmed) {
        setError('Enter a public http:// or https:// URL to scan.');
        return null;
      }
      try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          setError('Only http:// and https:// URLs are supported.');
          return null;
        }
      } catch {
        setError('Enter a valid URL starting with https:// or http://.');
        return null;
      }
      return { mode: 'url', url: trimmed };
    }

    const trimmedContent = textValue.trim();
    if (!trimmedContent) {
      setError(`Paste ${mode.toUpperCase()} content or click "Try Sample Leak" to test.`);
      return null;
    }
    if (payloadBytes > MAX_PAYLOAD_BYTES) {
      setError('Payload exceeds the 512 KB in-memory scan limit.');
      return null;
    }
    if (mode === 'json') {
      try {
        JSON.parse(trimmedContent);
      } catch {
        setError('Invalid JSON syntax. Check brackets, quotes, and trailing commas.');
        return null;
      }
    }
    return { mode, content: trimmedContent };
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const scanInput = buildScanInput();
    if (!scanInput) return;

    setIsScanning(true);
    const report = runMockScan(scanInput);
    router.push(`/report/${report.id}`);
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur sm:p-7">
      {/* In-memory trust bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>In-Memory Only • Zero Payload Storage</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          100% Self-Serve • No Account Required to Scan
        </span>
      </div>

      {/* Mode Tabs */}
      <div
        role="tablist"
        aria-label="Scanner input mode"
        className="grid grid-cols-3 gap-2 rounded-xl bg-slate-950 p-1.5"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === mode;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleModeChange(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-slate-400">{activeTab.hint}</p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        {mode === 'url' ? (
          <div>
            <label htmlFor="scan-url-input" className="sr-only">
              Public webpage URL
            </label>
            <input
              id="scan-url-input"
              type="url"
              inputMode="url"
              placeholder="https://example.com/signup"
              value={urlValue}
              onChange={(e) => {
                setUrlValue(e.target.value);
                if (error) setError(null);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
            />
          </div>
        ) : (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-400">
              <label htmlFor="scan-payload-input">
                Paste {mode.toUpperCase()} snippet (processed in RAM only)
              </label>
              <span
                className={
                  payloadBytes > MAX_PAYLOAD_BYTES ? 'font-medium text-rose-400' : 'text-slate-500'
                }
              >
                {(payloadBytes / 1024).toFixed(1)} / 512 KB
              </span>
            </div>
            <textarea
              id="scan-payload-input"
              rows={8}
              spellCheck={false}
              placeholder={
                mode === 'json'
                  ? '{\n  "email": "user@example.com",\n  "api_key": "sk_live_..."\n}'
                  : 'id,email,phone\n1,user@example.com,+1-555-0100'
              }
              value={textValue}
              onChange={(e) => {
                setTextValue(e.target.value);
                if (error) setError(null);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
            />
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleTrySample}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <Sparkles className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Try Sample Leak
          </button>

          <button
            type="submit"
            disabled={isScanning}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <span>{isScanning ? 'Scanning in memory...' : 'Run Free Scan'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>
    </div>
  );
}
