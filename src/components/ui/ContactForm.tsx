'use client';

import { useState } from 'react';
import { resume } from '@/data/resume';
import { cn } from '@/lib/utils';

const { email: myEmail } = resume.personalInfo;
// FormSubmit delivers to the address in the URL. The first message sent to a new address triggers
// an activation email, and nothing is delivered until the link in it is clicked.
const ENDPOINT = `https://formsubmit.co/ajax/${myEmail}`;
const TIMEOUT_MS = 15000;
const LIMITS = { name: 100, message: 5000 };

type Status = 'idle' | 'loading' | 'success' | 'error';
const EMPTY = { name: '', email: '', message: '' };

interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className }: ContactFormProps) {
  const [formData, setFormData] = useState(EMPTY);
  // Hidden from people: only bots fill it in
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();
    if (!name || !message) {
      setStatus('error');
      return;
    }

    // A bot filled in the honeypot: act as if it worked, but send nothing
    if (honey) {
      setFormData(EMPTY);
      setStatus('success');
      return;
    }

    setStatus('loading');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _template: 'table',
          _honey: honey,
        }),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => null);

      // FormSubmit answers success: "false" (a string) when it refuses a message
      if (response.ok && data && String(data.success) !== 'false') {
        setFormData(EMPTY);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Once they start typing again, the last result no longer applies
    if (status === 'success' || status === 'error') setStatus('idle');
  };

  const loading = status === 'loading';
  const inputStyles =
    'w-full rounded-md border border-line bg-surface px-4 py-3 text-[15px] text-ink placeholder-subtle transition-colors focus:border-accent-2 focus:outline-none focus:ring-2 focus:ring-accent-2/20 disabled:opacity-60';

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4', className)}>
      {/* Honeypot for spam protection: hidden from people and screen readers */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          type="text"
          name="name"
          placeholder="Your name"
          aria-label="Your name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          maxLength={LIMITS.name}
          required
          disabled={loading}
          className={inputStyles}
        />
        <input
          type="email"
          name="email"
          placeholder="Your email"
          aria-label="Your email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={loading}
          className={inputStyles}
        />
      </div>

      <div>
        <textarea
          name="message"
          placeholder="Your message"
          aria-label="Your message"
          value={formData.message}
          onChange={handleChange}
          maxLength={LIMITS.message}
          required
          disabled={loading}
          rows={6}
          className={cn(inputStyles, 'resize-none')}
        />
        <p className="mt-1 text-right font-mono text-xs text-subtle" aria-hidden="true">
          {formData.message.length}/{LIMITS.message}
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={cn(
          'rounded-md bg-ink px-6 py-3 text-sm font-medium text-paper transition-opacity',
          loading ? 'cursor-not-allowed opacity-50' : 'hover:opacity-85'
        )}
      >
        {loading ? 'Sending…' : 'Send message'}
      </button>

      {/* Always in the page, so screen readers announce the result when it appears */}
      <div aria-live="polite" className="text-sm">
        {status === 'success' && (
          <p className="text-accent">Thank you. Your message has been sent, and I&apos;ll get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="text-red-600 dark:text-red-400">
            Your message couldn&apos;t be sent. Please try again, or email me directly at{' '}
            <a href={`mailto:${myEmail}`} className="font-medium underline underline-offset-4">
              {myEmail}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
