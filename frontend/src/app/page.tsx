import { Code2, FileWarning, LockKeyhole, ShieldCheck } from 'lucide-react';
import { ScannerTabs } from '@/components/ScannerTabs';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Zero Raw-Data Retention',
    description:
      'Payloads are analyzed strictly in memory and discarded immediately. We never store raw CSVs, JSON bodies, or PII values.',
  },
  {
    icon: FileWarning,
    title: 'PII, Secrets & Form Gaps',
    description:
      'Catches exposed emails, phone numbers, tax/national IDs, API keys, GET-method forms, and missing consent or privacy links.',
  },
  {
    icon: Code2,
    title: 'Copy-Paste Code & Notice Fixes',
    description:
      'Every finding pairs a plain-English risk explanation with ready-to-paste masking helpers and privacy notice text.',
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-1 text-xs font-medium text-slate-300">
          <LockKeyhole className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          <span>Zero-Contact Privacy Audit • Instant Self-Serve Results</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Catch PII Leaks &amp; Risky Forms Before You Ship
        </h1>
        <p className="mt-4 text-base text-slate-300 sm:text-lg">
          Scan a public webpage URL or paste a JSON/CSV payload in seconds. Get a Privacy Health
          Score, exact leak locations, and copy-paste fixes—with zero data stored.
        </p>
      </section>

      {/* Scanner Workbench */}
      <section className="mx-auto mt-10 max-w-3xl" aria-label="Privacy scanner">
        <ScannerTabs />
      </section>

      {/* Value Pillars */}
      <section className="mt-16 grid gap-6 sm:grid-cols-3" aria-label="Key capabilities">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
            >
              <Icon className="h-5 w-5 text-brand-500" aria-hidden="true" />
              <h2 className="mt-3 text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}
