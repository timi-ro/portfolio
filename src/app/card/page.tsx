import type { Metadata } from 'next';
import Link from 'next/link';
import { card, SITE_URL } from '@/data/card';
import { ShowQr } from '@/components/ui/ShowQr';
import { EmailIcon, GitHubIcon, LinkedInIcon, MediumIcon, StackOverflowIcon } from '@/components/ui/SocialLinks';

// The virtual business card the QR code opens: made for a phone held out at an event
export const metadata: Metadata = {
  title: `${card.name} · ${card.title}`,
  description: `${card.title} at ${card.company}. Links, contact details and open roles.`,
};

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  );
}

function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16M15 9h4a1 1 0 011 1v11M3 21h18M8 8h3M8 12h3M8 16h3" />
    </svg>
  );
}

function SparkIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
    </svg>
  );
}

export default function CardPage() {
  const links = [
    { label: 'Email', detail: card.email, href: `mailto:${card.email}`, Icon: EmailIcon },
    { label: 'LinkedIn', detail: card.linkedin.replace('https://', ''), href: card.linkedin, Icon: LinkedInIcon },
    { label: 'GitHub', detail: card.github.replace('https://', ''), href: card.github, Icon: GitHubIcon },
    { label: 'Portfolio', detail: card.website.replace('https://', ''), href: card.website, Icon: GlobeIcon },
    { label: card.company, detail: card.companyUrl.replace(/^https:\/\/|\/$/g, ''), href: card.companyUrl, Icon: BuildingIcon },
    { label: 'Stack Overflow', detail: 'Answers and questions', href: card.stackoverflow, Icon: StackOverflowIcon },
    { label: 'Medium', detail: 'Writing', href: card.medium, Icon: MediumIcon },
  ];

  return (
    <main className="flex min-h-svh items-center justify-center px-5 py-10">
      <div className="w-full max-w-sm">
        {/* The card itself */}
        <section className="relative overflow-hidden rounded-2xl border border-line bg-surface px-6 pb-6 pt-8 shadow-[0_0_0_1px_var(--line),0_20px_60px_-30px_var(--accent-2)]">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent-2 to-accent" />

          <div>
            <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight text-ink">{card.name}</h1>
            <p className="mt-2 text-[15px] font-medium text-ink">{card.title}</p>
            <p className="mt-0.5 text-sm text-muted">
              at{' '}
              <a href={card.companyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline underline-offset-4">
                {card.company}
              </a>
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-subtle">{card.location}</p>
          </div>

          <div className="mt-6 grid grid-cols-[1fr_auto] gap-3">
            <a
              href="/card/contact.vcf"
              download="fatemeh-rostami.vcf"
              className="flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
              Save contact
            </a>
            <ShowQr url={`${SITE_URL}/card`} />
          </div>

          <ul className="mt-5 divide-y divide-line border-y border-line">
            {links.map(({ label, detail, href, Icon }) => {
              const external = href.startsWith('http');
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group flex items-center gap-4 py-3.5"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-subtle transition-colors group-hover:text-accent-2" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] text-ink">{label}</span>
                      <span className="block truncate font-mono text-xs text-subtle">{detail}</span>
                    </span>
                    <span aria-hidden="true" className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent-2">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <Link
            href="/join"
            className="mt-5 flex items-center gap-3 rounded-lg border border-accent-2/50 bg-accent-soft/40 px-4 py-3 transition-colors hover:border-accent-2"
          >
            <SparkIcon className="h-5 w-5 shrink-0 text-accent-2" />
            <span className="flex-1">
              <span className="block text-[15px] font-medium text-ink">I&apos;m hiring</span>
              <span className="block text-xs text-muted">Junior software engineers in Istanbul</span>
            </span>
            <span aria-hidden="true" className="text-accent-2">→</span>
          </Link>
        </section>

        <p className="mt-6 text-center font-mono text-xs text-subtle">
          <Link href="/" className="hover:text-accent">fatemehrostami.dev</Link>
        </p>
      </div>
    </main>
  );
}
