'use client';

import { useState } from 'react';
import { inquire } from '@/content/site';

interface FormValues {
  names: string;
  email: string;
  date: string;
  venue: string;
  interest: string;
}

const INITIAL: FormValues = {
  names: '',
  email: '',
  date: '',
  venue: '',
  interest: 'Photography',
};

function validate(form: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!form.names.trim()) errors.names = 'Please enter your names.';
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.date.trim()) errors.date = 'Please enter your wedding date.';
  if (!form.venue.trim()) errors.venue = 'Please enter your venue.';
  return errors;
}

const inputClass =
  'h-[48px] w-full px-3.5 border border-light-sage bg-sage-dark text-cream text-[16px] placeholder:text-cream/50 focus:outline-none focus:border-cream/60 transition-colors';

const selectClass =
  'h-[48px] w-full px-3.5 border border-light-sage bg-sage-dark text-cream text-[16px] focus:outline-none focus:border-cream/60 transition-colors appearance-none';

export function InquireSection() {
  const [form, setForm] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState(false);

  function set(key: keyof FormValues, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    setServerError(false);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setServerError(true);
      }
    } catch {
      setServerError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="inquire" aria-labelledby="inquire-heading" className="bg-sage text-cream">
      <div className="wrap py-22">
        <div className="flex flex-wrap gap-14 items-start">
          {/* ── Left: copy ──────────────────────── */}
          <div className="flex-[1_1_320px] min-w-0">
            <p className="eyebrow text-pale-sage mb-4">{inquire.eyebrow}</p>
            <h2
              id="inquire-heading"
              className="mt-0 mb-4 font-serif font-medium text-cream leading-[1.1]"
              style={{ fontSize: 'clamp(38px, 4.4vw, 56px)' }}
            >
              {inquire.heading}
            </h2>
            <p className="m-0 max-w-[420px] leading-[1.7] text-[17px] text-cream/90">
              {inquire.body}
            </p>
          </div>

          {/* ── Right: form ─────────────────────── */}
          <div className="flex-[1_1_400px] min-w-0">
            {submitted ? (
              <div className="py-10 text-center">
                <p className="font-serif italic text-[28px] text-cream">Thank you!</p>
                <p className="mt-3 text-cream/80 text-[17px]">
                  We received your inquiry and will reply within two days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Inquiry form"
                className="flex flex-col gap-4"
              >
                {/* Row 1: names + email */}
                <div className="flex flex-wrap gap-4">
                  <label className="flex-[1_1_180px] flex flex-col gap-2 text-[13px] tracking-[.14em] uppercase text-cream">
                    Your names
                    <input
                      type="text"
                      autoComplete="name"
                      value={form.names}
                      onChange={(e) => set('names', e.target.value)}
                      aria-invalid={!!errors.names}
                      aria-describedby={errors.names ? 'err-names' : undefined}
                      className={inputClass}
                    />
                    {errors.names && (
                      <span id="err-names" role="alert" className="text-[12px] text-cream/80 normal-case tracking-normal">
                        {errors.names}
                      </span>
                    )}
                  </label>

                  <label className="flex-[1_1_180px] flex flex-col gap-2 text-[13px] tracking-[.14em] uppercase text-cream">
                    Email
                    <input
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      className={inputClass}
                    />
                    {errors.email && (
                      <span id="err-email" role="alert" className="text-[12px] text-cream/80 normal-case tracking-normal">
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>

                {/* Row 2: date + venue */}
                <div className="flex flex-wrap gap-4">
                  <label className="flex-[1_1_180px] flex flex-col gap-2 text-[13px] tracking-[.14em] uppercase text-cream">
                    Wedding date
                    <input
                      type="text"
                      placeholder="e.g. June 14, 2027"
                      value={form.date}
                      onChange={(e) => set('date', e.target.value)}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? 'err-date' : undefined}
                      className={inputClass}
                    />
                    {errors.date && (
                      <span id="err-date" role="alert" className="text-[12px] text-cream/80 normal-case tracking-normal">
                        {errors.date}
                      </span>
                    )}
                  </label>

                  <label className="flex-[1_1_180px] flex flex-col gap-2 text-[13px] tracking-[.14em] uppercase text-cream">
                    Venue
                    <input
                      type="text"
                      value={form.venue}
                      onChange={(e) => set('venue', e.target.value)}
                      aria-invalid={!!errors.venue}
                      aria-describedby={errors.venue ? 'err-venue' : undefined}
                      className={inputClass}
                    />
                    {errors.venue && (
                      <span id="err-venue" role="alert" className="text-[12px] text-cream/80 normal-case tracking-normal">
                        {errors.venue}
                      </span>
                    )}
                  </label>
                </div>

                {/* Interested in */}
                <label className="flex flex-col gap-2 text-[13px] tracking-[.14em] uppercase text-cream">
                  Interested in
                  <select
                    value={form.interest}
                    onChange={(e) => set('interest', e.target.value)}
                    className={selectClass}
                  >
                    {inquire.interests.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                {serverError && (
                  <p role="alert" className="text-[14px] text-cream/80">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="self-start min-h-[48px] px-8 bg-cream text-ink font-sans text-[15px] tracking-[.05em] hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer border-0"
                >
                  {submitting ? 'Sending…' : 'Send inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
