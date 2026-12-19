import { recentWeddings } from '@/content/site';
import { GalleryImage } from '@/components/ui/GalleryImage';

export function RecentWeddings() {
  const [col1, col2a, col2b, col3] = recentWeddings;

  return (
    <section id="work" aria-labelledby="work-heading">
      <div className="wrap py-24">
        {/* Heading row */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-9">
          <h2
            id="work-heading"
            className="m-0 font-serif font-medium text-[46px] text-ink"
          >
            Recent weddings
          </h2>
          <a
            href="#work"
            className="text-sage text-[15px] tracking-[.04em] hover:opacity-70 transition-opacity"
          >
            View the full portfolio →
          </a>
        </div>

        {/* 3-column gallery grid */}
        <div className="flex flex-wrap gap-5 items-stretch">
          {/* Column 1: tall 3:4 */}
          <div className="flex-[1.1_1_280px] min-w-0 relative">
            <div className="w-full overflow-hidden rounded-[6px]" style={{ aspectRatio: '3 / 4' }}>
              <GalleryImage item={col1} />
            </div>
            <div className="absolute left-3.5 bottom-3.5 bg-cream px-3.5 py-2 rounded text-[14px] text-ink">
              {col1.caption}
            </div>
          </div>

          {/* Column 2: two stacked 4:3 */}
          <div className="flex-[1_1_260px] min-w-0 flex flex-col gap-5">
            <div className="relative">
              <div className="w-full overflow-hidden rounded-[6px]" style={{ aspectRatio: '4 / 3' }}>
                <GalleryImage item={col2a} />
              </div>
              <div className="absolute left-3.5 bottom-3.5 bg-cream px-3.5 py-2 rounded text-[14px] text-ink">
                {col2a.caption}
              </div>
            </div>
            <div className="relative">
              <div className="w-full overflow-hidden rounded-[6px]" style={{ aspectRatio: '4 / 3' }}>
                <GalleryImage item={col2b} />
              </div>
              <div className="absolute left-3.5 bottom-3.5 bg-cream px-3.5 py-2 rounded text-[14px] text-ink">
                {col2b.caption}
              </div>
            </div>
          </div>

          {/* Column 3: tall 3:4 */}
          <div className="flex-[1.1_1_280px] min-w-0 relative">
            <div className="w-full overflow-hidden rounded-[6px]" style={{ aspectRatio: '3 / 4' }}>
              <GalleryImage item={col3} />
            </div>
            <div className="absolute left-3.5 bottom-3.5 bg-cream px-3.5 py-2 rounded text-[14px] text-ink">
              {col3.caption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
