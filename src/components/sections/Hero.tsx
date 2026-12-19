import Image from 'next/image';
import { hero, team } from '@/content/site';
import { SceneA } from '@/components/svg/Scenes';

export function Hero() {
  return (
    <section aria-label="Hero">
      <div className="wrap flex flex-wrap items-center gap-14 pt-10 pb-22">
        {/* ── Left: copy ─────────────────────────── */}
        <div className="flex-[1_1_420px] min-w-0">
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1
            className="mt-5 mb-6 font-serif font-medium leading-[1.02] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(48px, 6.4vw, 88px)' }}
          >
            {hero.h1Line1}
            <br />
            <em className="font-normal text-sage">{hero.h1Line2}</em>
          </h1>

          <p className="mb-8 max-w-[460px] text-[18px] leading-[1.65] text-muted">
            {hero.body}
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href={hero.ctaPrimary.href}
              className="inline-flex items-center min-h-[48px] px-[30px] bg-sage text-cream text-[15px] tracking-[.05em] hover:opacity-90 transition-opacity"
            >
              {hero.ctaPrimary.label}
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="inline-flex items-center min-h-[48px] px-1.5 text-ink border-b border-ink text-[15px] tracking-[.05em] hover:opacity-70 transition-opacity"
            >
              {hero.ctaSecondary.label}
            </a>
          </div>

          {/* Avatar row */}
          <div className="flex items-center gap-4">
            <div className="flex shrink-0">
              <div className="rounded-full overflow-hidden border-[3px] border-cream w-14 h-14 shrink-0">
                <Image
                  src={team.lead.image}
                  alt="Lead photographer"
                  width={56}
                  height={56}
                  className="object-cover w-full h-full"
                  style={{ transform: 'scale(1.6)', transformOrigin: '56% 22%' }}
                />
              </div>
              <Image
                src={team.second.image}
                alt="Second shooter"
                width={56}
                height={56}
                className="rounded-full object-cover border-[3px] border-cream -ml-3.5 block"
                style={{ objectPosition: '52% 30%' }}
              />
            </div>
            <p className="text-[15px] leading-[1.45] text-muted">
              {hero.teamIntro}
              <br />
              <a
                href={hero.teamLink.href}
                className="text-sage underline underline-offset-2 hover:opacity-70 transition-opacity"
              >
                {hero.teamLink.label}
              </a>
            </p>
          </div>
        </div>

        {/* ── Right: arch image ──────────────────── */}
        <div className="flex-[1_1_420px] min-w-0 relative">
          <div className="w-full overflow-hidden bg-pale-sage arch" style={{ aspectRatio: '4 / 5' }}>
            <SceneA
              role="img"
              aria-label="Illustration of a couple under a floral arch"
              width="100%"
              height="100%"
              style={{ display: 'block' }}
            />
          </div>

          {/* Floating booking badge */}
          <div
            className="absolute left-[-20px] bottom-9 bg-cream px-[22px] py-[14px] rounded-lg font-serif italic text-[22px] text-ink"
            style={{ boxShadow: '0 6px 24px rgba(46,58,47,.14)' }}
            aria-label={hero.bookingBadge}
          >
            {hero.bookingBadge}
          </div>
        </div>
      </div>
    </section>
  );
}
