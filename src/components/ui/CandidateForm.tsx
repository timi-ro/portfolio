'use client';

import { useState } from 'react';
import { CANDIDATES_ENDPOINT, openRoles } from '@/data/openRoles';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

// Sends the application to the candidates Worker, which adds it to a Notion database with the
// résumé attached. Everything happens on this page: no redirects and no third-party form.
const MAX_FILE_MB = 5;
const TIMEOUT_MS = 60000;

type Status = 'idle' | 'sending' | 'sent' | 'error';

// Marks a required field. The inputs themselves carry `required`, so screen readers announce it.
const Req = () => (
  <span aria-hidden="true" className="ml-0.5 text-accent-2">
    *
  </span>
);
const NOTE_MIN = 30;

interface CandidateFormProps {
  className?: string;
}

const checkFile = (file: File | undefined) => {
  if (!file || file.size === 0) return 'Please attach your résumé.';
  if (!/\.(pdf|docx?)$/i.test(file.name)) return 'Please attach a PDF or Word document.';
  if (file.size > MAX_FILE_MB * 1024 * 1024) return `Please keep the file under ${MAX_FILE_MB} MB.`;
  return '';
};

export function CandidateForm({ className }: CandidateFormProps) {
  // With a single opening there's nothing to choose, so the role is sent without asking
  const [role, setRole] = useState(openRoles.length === 1 ? openRoles[0].id : '');
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  if (!CANDIDATES_ENDPOINT) {
    return (
      <p className={cn('rounded-lg border border-line bg-surface p-6 text-[15px] text-muted', className)}>
        Applications open soon. Please check back in a few days.
      </p>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const problem = checkFile(data.get('resume') as File | undefined);
    setFileError(problem);
    if (problem) return;

    setStatus('sending');
    setError('');
    try {
      const response = await fetch(CANDIDATES_ENDPOINT, {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (response.ok && result?.ok) {
        // Only the track goes to GA, never anything the candidate typed
        trackEvent('join_submit', { role: String(data.get('role') ?? '') });
        setStatus('sent');
        return;
      }
      setError(result?.error ?? '');
      setStatus('error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div role="status" className={cn('rounded-lg border border-line bg-surface p-6', className)}>
        <p className="text-[17px] text-ink">Thank you, your application has been sent.</p>
        <p className="mt-2 text-[15px] text-muted">I&apos;ll read it and get back to you about next steps.</p>
      </div>
    );
  }

  const sending = status === 'sending';
  const inputStyles =
    'w-full rounded-md border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder-subtle transition-colors focus:border-accent-2 focus:outline-none focus:ring-2 focus:ring-accent-2/20 disabled:opacity-60';
  const labelStyles = 'mb-2 block text-sm font-medium text-ink';
  const roleTitle = openRoles.find((r) => r.id === role)?.title ?? '';

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
      {/* Honeypot for spam protection: hidden from people and screen readers */}
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="text-sm text-subtle">
        All fields are required <Req />
      </p>

      {openRoles.length === 1 ? (
        <input type="hidden" name="role" value={roleTitle} />
      ) : (
        <fieldset disabled={sending}>
          <legend className={labelStyles}>Which track are you applying for?<Req /></legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {openRoles.map((r) => (
              <label
                key={r.id}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-md border px-4 py-3 text-[15px] transition-colors',
                  role === r.id ? 'border-accent-2 bg-surface text-ink' : 'border-line text-muted hover:border-accent-2/60'
                )}
              >
                <input
                  type="radio"
                  name="role"
                  value={r.title}
                  checked={role === r.id}
                  onChange={() => setRole(r.id)}
                  required
                  className="accent-[var(--accent-2)]"
                />
                <span>
                  {r.title}
                  <span className="ml-2 font-mono text-xs text-subtle">
                    {r.openings} {r.openings === 1 ? 'opening' : 'openings'}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset disabled={sending} className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="cand-name" className={labelStyles}>Full name<Req /></label>
            <input id="cand-name" type="text" name="name" autoComplete="name" maxLength={100} required className={inputStyles} />
          </div>
          <div>
            <label htmlFor="cand-email" className={labelStyles}>Email<Req /></label>
            <input id="cand-email" type="email" name="email" autoComplete="email" required className={inputStyles} />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="cand-location" className={labelStyles}>Where in Istanbul do you live?<Req /></label>
            <input
              id="cand-location"
              type="text"
              name="location"
              placeholder="District, e.g. Kadıköy"
              maxLength={100}
              required
              className={inputStyles}
            />
          </div>
          <div>
            <label htmlFor="cand-link" className={labelStyles}>
              LinkedIn, GitHub or portfolio<Req />
            </label>
            <input id="cand-link" type="url" name="link" placeholder="https://" required className={inputStyles} />
          </div>
        </div>

        <div>
          <label htmlFor="cand-cv" className={labelStyles}>Résumé<Req /></label>
          <input
            id="cand-cv"
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            required
            onChange={(e) => setFileError(e.target.files?.[0] ? checkFile(e.target.files[0]) : '')}
            aria-describedby="cand-cv-hint"
            className={cn(
              inputStyles,
              'file:mr-4 file:cursor-pointer file:rounded file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-sm file:text-paper'
            )}
          />
          <p id="cand-cv-hint" className={cn('mt-2 text-sm', fileError ? 'text-red-600 dark:text-red-400' : 'text-subtle')}>
            {fileError || `PDF or Word, up to ${MAX_FILE_MB} MB.`}
          </p>
        </div>

        <div>
          <label htmlFor="cand-note" className={labelStyles}>
            Tell me a bit about yourself and why this role interests you<Req />
          </label>
          <textarea
            id="cand-note"
            name="message"
            rows={5}
            minLength={NOTE_MIN}
            maxLength={2000}
            required
            aria-describedby="cand-note-hint"
            className={cn(inputStyles, 'resize-none')}
          />
          <p id="cand-note-hint" className="mt-2 text-sm text-subtle">
            A few sentences, at least {NOTE_MIN} characters.
          </p>
        </div>

        <fieldset className="space-y-3">
          <legend className={labelStyles}>Before you apply, please confirm<Req /></legend>
          <label className="flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="english" value="yes" required className="mt-1 accent-[var(--accent-2)]" />
            I&apos;m comfortable working in English every day, spoken and written.
          </label>
          <label className="flex items-start gap-3 text-sm text-muted">
            <input type="checkbox" name="istanbul" value="yes" required className="mt-1 accent-[var(--accent-2)]" />
            I live in Istanbul and can meet the team in person every two weeks.
          </label>
        </fieldset>

        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" name="consent" value="yes" required className="mt-1 accent-[var(--accent-2)]" />
          <span>
            I agree that my details and résumé are used only to assess my application.<Req />
          </span>
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={sending}
        className={cn(
          'rounded-md bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity',
          sending ? 'cursor-not-allowed opacity-50' : 'hover:opacity-85'
        )}
      >
        {sending ? 'Sending…' : 'Send application'}
      </button>

      <div aria-live="polite" className="text-sm">
        {status === 'error' && (
          <p className="text-red-600 dark:text-red-400">
            {error || 'Your application couldn’t be sent. Please check your connection and try again.'}
          </p>
        )}
      </div>
    </form>
  );
}
