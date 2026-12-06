import { Code2, FileWarning, LockKeyhole, ShieldCheck } from 'lucide-react';
import { ScannerTabs } from '@/components/ScannerTabs';

const HIGHLIGHTS = [
  {
    index: '01',
    icon: ShieldCheck,
    title: 'Zero Raw-Data Retention',
    description:
      'Payloads are analyzed strictly in memory and discarded immediately. Raw CSVs, JSON bodies, and PII values are never persisted.',
  },
  {
    index: '02',
    icon: FileWarning,
    title: 'PII, Secrets & Form Gaps',
    description:
      'Catches exposed emails, phone numbers, tax and national IDs, API keys, GET-method forms, and missing consent or privacy links.',
  },
  {
    index: '03',
    icon: Code2,
    title: 'Copy-Paste Code & Notice Fixes',
    description:
      'Every finding pairs a plain-English risk explanation with ready-to-paste masking helpers and privacy notice text.',
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      {/* Subtle top-edge ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(59,130,246,0.14),transparent)]"
      />

      <div className="relative mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        {/* Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-300">
            <LockKeyhole className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            <span>Zero-Contact Audit · Instant Self-Serve Results</span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
            Catch PII Leaks &amp; Risky Forms Before You Ship
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Scan a public webpage URL or paste a JSON or CSV payload in seconds. Get a Privacy
            Health Score, exact leak locations, and copy-paste fixes—with zero data stored.
          </p>
        </section>

        {/* Scanner Workbench */}
        <section className="mx-auto mt-10 max-w-3xl sm:mt-12" aria-label="Privacy scanner">
          <ScannerTabs />
        </section>

        {/* Architectural Capabilities Grid */}
        <section
          className="mt-20 border-t border-white/[0.08] pt-14 sm:mt-24 sm:pt-16"
          aria-label="Key capabilities"
        >
          <div className="grid divide-y divide-white/[0.08] border border-white/[0.08] rounded-2xl bg-zinc-950/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-zinc-900">
                        <Icon className="h-4 w-4 text-brand-400" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-zinc-600">{item.index}</span>
                    </div>
                    <h2 className="mt-5 text-base font-semibold tracking-tight text-white">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
