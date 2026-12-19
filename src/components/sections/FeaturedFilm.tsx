import { featuredFilm } from '@/content/site';
import { sceneMap } from '@/components/svg/Scenes';

export function FeaturedFilm() {
  const Scene = sceneMap[featuredFilm.still.scene];

  return (
    <section id="film" aria-labelledby="film-heading">
      <div className="wrap pb-24">
        <div className="flex flex-wrap gap-12 items-center bg-mist rounded-[12px] p-10">
          {/* Video still with play button */}
          <div className="flex-[1.5_1_420px] min-w-0 relative">
            <div className="w-full overflow-hidden rounded-[8px]" style={{ aspectRatio: '16 / 9' }}>
              <Scene
                role="img"
                aria-label={featuredFilm.still.alt}
                width="100%"
                height="100%"
                style={{ display: 'block' }}
              />
            </div>
            <button
              type="button"
              aria-label="Play the featured film"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72px] h-[72px] rounded-full bg-cream flex items-center justify-center hover:scale-105 transition-transform"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,.18)' }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M6 3l14 8-14 8z" fill="#4F6149" />
              </svg>
            </button>
          </div>

          {/* Copy */}
          <div className="flex-[1_1_280px] min-w-0">
            <p className="eyebrow">{featuredFilm.eyebrow}</p>
            <h2
              id="film-heading"
              className="mt-3.5 mb-3.5 font-serif font-medium text-[40px] leading-[1.1] text-ink"
            >
              {featuredFilm.title}
            </h2>
            <p className="m-0 mb-5 leading-[1.65] text-muted">
              {featuredFilm.meta}. {featuredFilm.note}
            </p>
            <a
              href={featuredFilm.link.href}
              className="inline-flex items-center min-h-[44px] text-sage border-b border-sage text-[15px] hover:opacity-70 transition-opacity"
            >
              {featuredFilm.link.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
