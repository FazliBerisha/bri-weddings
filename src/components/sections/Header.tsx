'use client';

import { useState } from 'react';
import { STUDIO_NAME, nav } from '@/content/site';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-cream sticky top-0 z-40 border-b border-pale-sage/50">
      <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-7">
        {/* Logo */}
        <a
          href="#top"
          className="font-serif italic text-[32px] leading-none text-ink shrink-0"
        >
          {STUDIO_NAME}
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex flex-wrap gap-x-8 gap-y-3 text-[15px] tracking-[.04em] text-ink"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-sage transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 justify-end">
          {/* Desktop CTA */}
          <a
            href="#inquire"
            className="hidden md:inline-flex items-center min-h-[44px] px-6 border border-sage text-sage text-[15px] tracking-[.04em] hover:bg-sage hover:text-cream transition-colors"
          >
            Check your date
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 text-ink"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile nav panel */}
      {open && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-pale-sage bg-cream px-6 py-6 flex flex-col gap-5"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[17px] text-ink hover:text-sage transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#inquire"
            className="inline-flex items-center justify-center min-h-[48px] px-6 border border-sage text-sage text-[15px] tracking-[.04em] w-fit mt-1"
            onClick={() => setOpen(false)}
          >
            Check your date
          </a>
        </div>
      )}
    </header>
  );
}
