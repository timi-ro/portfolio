import type { Metadata } from 'next';
import Link from 'next/link';
import { CandidateForm } from '@/components/ui/CandidateForm';
import { pageMeta } from '@/data/seo';
import { company, mustHaves, openRoles, positionTitle, type OpenRole } from '@/data/openRoles';

// Hidden page: reachable only by its link. It's left out of the menu and the sitemap, and search
// engines are asked not to index it. (It isn't listed in robots.txt, as that would advertise it.)
export const metadata: Metadata = {
  title: "I'm hiring",
  description: 'Junior Software Engineer: English-speaking, based in Istanbul, hybrid remote.',
  ...pageMeta({
    path: '/join',
    title: "I'm hiring | Fatemeh Rostami",
    description: 'Junior Software Engineer: English-speaking, based in Istanbul, hybrid remote.',
  }),
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="font-serif text-2xl font-normal tracking-tight text-ink">
        {title}
        <span className="text-accent-2">.</span>
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-relaxed text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent-2" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function JobDetails({ role }: { role: OpenRole }) {
  const { job } = role;
  return (
    <details className="group rounded-lg border border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-5 py-4 text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        <span>
          <span className="font-medium">{role.label} job description</span>
          <span className="ml-2 font-mono text-xs text-subtle">
            {role.openings} {role.openings === 1 ? 'opening' : 'openings'}
          </span>
        </span>
        <span aria-hidden="true" className="font-mono text-accent-2 transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="border-t border-line px-5 pb-10 [&>section:first-child]:mt-8">
        <Section title="About the role">
          {job.stack && (
            <ul aria-label={`${role.label} stack`} className="mb-5 flex flex-wrap gap-2">
              {job.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                  {tech}
                </li>
              ))}
            </ul>
          )}
          <div className="space-y-4 text-[15px] leading-relaxed text-muted">
            {job.role.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section title="What you'll do">
          <List items={job.responsibilities} />
        </Section>

        {job.firstSixMonths && (
          <Section title="Your first six months">
            <div className="grid gap-4 sm:grid-cols-2">
              {job.firstSixMonths.map((goal) => (
                <div key={goal.title} className="rounded-lg border border-line bg-surface p-5">
                  <p className="font-medium text-ink">{goal.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{goal.detail}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section title="What you need">
          <List items={job.required} />
        </Section>

        <Section title="Nice to have">
          <List items={job.preferred} />
        </Section>
      </div>
    </details>
  );
}

export default function JoinPage() {
  const totalOpenings = openRoles.reduce((sum, r) => sum + r.openings, 0);

  return (
    <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
      <Link href="/" className="font-mono text-sm text-subtle transition-colors hover:text-accent">
        ← fatemehrostami.dev
      </Link>

      <h1 className="mt-10 font-serif text-4xl font-normal tracking-tight text-ink md:text-5xl">
        I&apos;m hiring<span className="text-accent-2">.</span>
      </h1>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xl font-medium text-ink">{positionTitle}</p>
        <span className="font-mono text-xs text-accent">
          {totalOpenings} openings: {openRoles.map((r) => `${r.openings} ${r.label}${r.openings > 1 ? 's' : ''}`).join(', ')}
        </span>
      </div>

      {/* The two non-negotiables, up front */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {mustHaves.map((item) => (
          <div key={item.title} className="rounded-lg border border-accent-2/50 bg-surface p-5">
            <p className="font-medium text-ink">{item.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
          </div>
        ))}
      </div>

      <Section title="About the company">
        <p className="text-[15px] leading-relaxed text-muted">{company}</p>
      </Section>

      {/* One job description per track, folded away so the must-haves and the form stay close */}
      <div className="mt-10 space-y-4">
        {openRoles.map((role) => (
          <JobDetails key={role.id} role={role} />
        ))}
      </div>

      <Section title="Apply">
        <CandidateForm />
      </Section>
    </div>
  );
}
