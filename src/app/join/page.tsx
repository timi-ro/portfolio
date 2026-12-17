import type { Metadata } from 'next';
import Link from 'next/link';
import { CandidateForm } from '@/components/ui/CandidateForm';
import { openRoles } from '@/data/openRoles';

// Hidden page: reachable only by its link. It's left out of the menu and the sitemap, and search
// engines are asked not to index it. (It isn't listed in robots.txt, as that would advertise it.)
export const metadata: Metadata = {
  title: 'Join my team',
  description: 'Open engineering roles on my team at SCOREalytics.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function JoinPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
      <Link href="/" className="font-mono text-sm text-subtle transition-colors hover:text-accent">
        ← fatemehrostami.dev
      </Link>

      <h1 className="mt-10 font-serif text-4xl font-normal tracking-tight text-ink md:text-5xl">
        Join my team<span className="text-accent-2">.</span>
      </h1>
      <p className="mt-6 text-[17px] leading-relaxed text-muted">
        I&apos;m a lead software engineer at SCOREalytics, a legal regulatory-intelligence platform, and
        we&apos;re hiring. If one of these roles fits you, send me your résumé below and I&apos;ll be in
        touch to set up an interview.
      </p>

      <section aria-label="Open roles" className="mt-12 space-y-4">
        {openRoles.map((role) => (
          <article key={role.id} className="rounded-lg border border-line bg-surface p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-medium text-ink">{role.title}</h2>
              <span className="font-mono text-xs text-accent">
                {role.openings} {role.openings === 1 ? 'opening' : 'openings'}
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{role.summary}</p>
          </article>
        ))}
      </section>

      <section aria-label="Apply" className="mt-16">
        <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
          Apply<span className="text-accent-2">.</span>
        </h2>
        <CandidateForm className="mt-8" />
      </section>
    </div>
  );
}
