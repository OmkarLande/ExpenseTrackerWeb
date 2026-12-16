'use client';

import { useId, useState, type FormEvent } from 'react';
import { Alert, Button } from '@og-ui/react';
import { TESTERS_GROUP_URL, WAITLIST_ENDPOINT } from '@/config/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type StatusState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string }
  | { kind: 'notice'; message: string };

export function WaitlistForm({ variant = 'card' }: { variant?: 'hero' | 'card' }) {
  const inputId = useId();
  const hintId = `${inputId}-hint`;
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [status, setStatus] = useState<StatusState>({ kind: 'idle' });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (honeypot.trim() !== '') {
      setStatus({
        kind: 'success',
        message: 'Thanks! Your request has been noted for early testing.',
      });
      return;
    }

    const trimmed = email.trim();
    if (!trimmed) {
      setFieldError('Enter your email address so we can send an invite.');
      return;
    }
    if (!EMAIL_RE.test(trimmed)) {
      setFieldError('Enter a valid email address, like name@example.com.');
      return;
    }

    setFieldError('');

    if (!WAITLIST_ENDPOINT) {
      setStatus({
        kind: 'notice',
        message:
          'Waitlist submissions are not wired yet. Check back soon or use the testers group link once posted.',
      });
      return;
    }

    setStatus({ kind: 'submitting' });

    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email: trimmed, source: 'finny-landing' }),
      });

      if (!res.ok) {
        setStatus({
          kind: 'error',
          message: 'Could not save your request right now. Please try again in a moment.',
        });
        return;
      }

      setEmail('');
      setStatus({
        kind: 'success',
        message: 'You are on the early-tester list. We will email you when the next Android slot opens.',
      });
    } catch {
      setStatus({
        kind: 'error',
        message: 'Could not reach the waitlist endpoint. Check your connection and try again.',
      });
    }
  }

  const isSubmitting = status.kind === 'submitting';

  const honeypotField = (
    <div className="sr-hp" aria-hidden="true">
      <label htmlFor={`${inputId}-company`}>Leave this field empty</label>
      <input
        id={`${inputId}-company`}
        name="company"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />
    </div>
  );

  const feedback = (
    <>
      {TESTERS_GROUP_URL ? (
        <div className="waitlist-actions">
          <a
            href={TESTERS_GROUP_URL}
            className="og-button og-button--ghost"
            rel="noopener noreferrer"
          >
            Join with Google Group
          </a>
        </div>
      ) : null}

      {status.kind === 'success' ? (
        <Alert variant="success" title="You are on the list">
          {status.message}
        </Alert>
      ) : null}

      {status.kind === 'error' ? (
        <Alert variant="danger" title="Could not submit" role="alert">
          {status.message}
        </Alert>
      ) : null}

      {status.kind === 'notice' ? (
        <Alert variant="accent" title="Waitlist status">
          {status.message}
        </Alert>
      ) : null}
    </>
  );

  if (variant === 'hero') {
    return (
      <form className="hero-waitlist-wrap" onSubmit={handleSubmit} noValidate>
        {honeypotField}
        <div className="hero-pill-form">
          <label htmlFor={inputId} className="sr-only-label">
            Email address for Finny early testers
          </label>
          <input
            id={inputId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="hero-pill-input"
            aria-invalid={fieldError ? true : undefined}
            aria-describedby={fieldError ? hintId : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldError) setFieldError('');
              if (status.kind !== 'idle') setStatus({ kind: 'idle' });
            }}
            required
          />
          <Button
            type="submit"
            variant="primary"
            shine
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Joining…' : 'Join the early testers'}
          </Button>
        </div>

        {fieldError ? (
          <p id={hintId} role="alert" className="og-hint og-hint--error">
            {fieldError}
          </p>
        ) : null}

        {feedback}
      </form>
    );
  }

  return (
    <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
      {honeypotField}

      <div className="og-field waitlist-field">
        <label htmlFor={inputId} className="og-label og-label--required">
          Email address
        </label>
        <div className="waitlist-input-row">
          <input
            id={inputId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            className="og-input waitlist-input"
            aria-invalid={fieldError ? true : undefined}
            aria-describedby={hintId}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldError) setFieldError('');
              if (status.kind !== 'idle') setStatus({ kind: 'idle' });
            }}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="waitlist-submit"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Joining…' : 'Join the early testers'}
          </Button>
        </div>
        <p
          id={hintId}
          role={fieldError ? 'alert' : undefined}
          className={fieldError ? 'og-hint og-hint--error' : 'og-hint'}
        >
          {fieldError || 'Used only to send your Android closed-test invite.'}
        </p>
      </div>

      {feedback}
    </form>
  );
}
