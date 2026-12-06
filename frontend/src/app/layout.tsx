import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { Shield } from 'lucide-react';
import './globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZeroLeak-Scan — In-Memory PII & Form Privacy Scanner',
  description:
    'Zero-contact, in-memory scanner to detect PII leaks, exposed secrets, and risky web form disclosures in seconds.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#09090b]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight text-white transition hover:text-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-zinc-900">
                <Shield className="h-4 w-4 text-brand-400" aria-hidden="true" />
              </span>
              <span>ZeroLeak-Scan</span>
            </Link>
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-6 text-sm text-zinc-400"
            >
              <Link
                href="/tools/json-pii-checker"
                className="rounded-md py-1 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                JSON Checker
              </Link>
              <Link
                href="/tools/form-privacy-checker"
                className="rounded-md py-1 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Form Checker
              </Link>
              <Link
                href="/legal/privacy"
                className="rounded-md py-1 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Privacy
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-white/[0.08] bg-[#09090b] py-8 text-xs text-zinc-500">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
            <p className="leading-relaxed">
              ZeroLeak-Scan — 100% self-serve, in-memory scanning. Informational audit only, not
              legal advice.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/legal/privacy"
                className="rounded transition hover:text-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/legal/terms"
                className="rounded transition hover:text-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Terms
              </Link>
              <Link
                href="/legal/refunds"
                className="rounded transition hover:text-zinc-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Refunds
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
