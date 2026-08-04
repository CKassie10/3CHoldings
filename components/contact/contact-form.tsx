'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ActionButton } from '@/components/ui/button';
import { solutions } from '@/lib/data/solutions';
import { cn, EASE_EXPO } from '@/lib/utils';

const amountBands = [
  'R250,000 – R1,000,000',
  'R1,000,000 – R5,000,000',
  'R5,000,000 – R15,000,000',
  'R15,000,000 – R30,000,000',
  'R30,000,000 – R50,000,000',
];

/** Pick the band a deep-linked amount falls into (set by the homepage dial). */
function bandFor(amount: number | null) {
  if (!amount) return '';
  if (amount <= 1_000_000) return amountBands[0];
  if (amount <= 5_000_000) return amountBands[1];
  if (amount <= 15_000_000) return amountBands[2];
  if (amount <= 30_000_000) return amountBands[3];
  return amountBands[4];
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

const fieldClass =
  'w-full border-b border-black/15 bg-transparent py-4 text-base text-ink outline-none transition-colors duration-400 ease-expo placeholder:text-ink-600/35 focus:border-ember';

export function ContactForm() {
  const params = useSearchParams();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [amountBand, setAmountBand] = useState('');

  useEffect(() => {
    const raw = params.get('amount');
    const parsed = raw ? Number(raw) : null;
    setAmountBand(bandFor(Number.isFinite(parsed) ? parsed : null));
  }, [params]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setError(null);

    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data?.error ?? 'Something went wrong.');

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
            className="border border-black/10 bg-paper-dim p-10 lg:p-14"
            role="status"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ember text-ink">
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
                <path
                  d="M1 7l5.5 5.5L17 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="mt-8 font-display text-display-sm text-ink">
              Application received.
            </h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-600/75">
              Thank you — one of our specialists will be in touch within one business day.
              If it is urgent, call us on +27 81 350 6012.
            </p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-8 text-[0.7rem] font-semibold uppercase tracking-wider2 text-ink underline decoration-ember decoration-2 underline-offset-4"
            >
              Submit another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_EXPO }}
            className="grid gap-x-10 gap-y-8 sm:grid-cols-2"
            noValidate={false}
          >
            <div>
              <label htmlFor="name" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Full name <span className="text-ember">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="company" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Registered business name"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Email <span className="text-ember">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.co.za"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+27"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="fundingType" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Funding type <span className="text-ember">*</span>
              </label>
              <select
                id="fundingType"
                name="fundingType"
                required
                defaultValue=""
                className={cn(fieldClass, 'cursor-pointer appearance-none')}
              >
                <option value="" disabled>
                  Select a facility
                </option>
                {solutions.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="International / SPV & Bank Instruments">
                  International / SPV &amp; Bank Instruments
                </option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>

            <div>
              <label htmlFor="amount" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Amount required <span className="text-ember">*</span>
              </label>
              <select
                id="amount"
                name="amount"
                required
                value={amountBand}
                onChange={(e) => setAmountBand(e.target.value)}
                className={cn(fieldClass, 'cursor-pointer appearance-none')}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {amountBands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-[0.65rem] uppercase tracking-wider2 text-ink-600/55">
                Tell us about the requirement
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="What is the capital for, what security is available, and when do you need it?"
                className={cn(fieldClass, 'resize-none')}
              />
            </div>

            {/* Honeypot — bots fill it, humans never see it. */}
            <div className="hidden" aria-hidden>
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="sm:col-span-2">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <ActionButton type="submit" variant="ember" disabled={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending…' : 'Submit application'}
                </ActionButton>
                <p className="max-w-xs text-xs leading-relaxed text-ink-600/50">
                  We use your details only to respond to this enquiry. No obligation, no
                  cost for the initial consultation.
                </p>
              </div>

              {status === 'error' && error ? (
                <p role="alert" className="mt-6 border-l-2 border-ember pl-4 text-sm text-ink-600">
                  {error}
                </p>
              ) : null}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
