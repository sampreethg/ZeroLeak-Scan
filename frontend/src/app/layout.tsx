import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import './globals.css';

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
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-white"
            >
              <Shield className="h-5 w-5 text-brand-500" aria-hidden="true" />
              <span>ZeroLeak-Scan</span>
            </Link>
            <nav aria-label="Primary navigation" className="flex items-center gap-5 text-sm text-slate-300">
              <Link href="/tools/json-pii-checker" className="hover:text-white">
                JSON Checker
              </Link>
              <Link href="/tools/form-privacy-checker" className="hover:text-white">
                Form Checker
              </Link>
              <Link href="/legal/privacy" className="hover:text-white">
                Privacy
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-xs text-slate-400">
          <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
            <p>
              ZeroLeak-Scan — 100% self-serve, in-memory scanning. Informational audit only, not
              legal advice.
            </p>
            <div className="flex items-center gap-4">
              <Link href="/legal/privacy" className="hover:text-slate-200">
                Privacy Policy
              </Link>
              <Link href="/legal/terms" className="hover:text-slate-200">
                Terms
              </Link>
              <Link href="/legal/refunds" className="hover:text-slate-200">
                Refunds
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
