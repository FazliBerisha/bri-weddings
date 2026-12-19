import { socialStrip } from '@/content/site';
import { sceneMap } from '@/components/svg/Scenes';

export function SocialStrip() {
  return (
    <section aria-label="Social media preview">
      <div className="wrap pb-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <h2 className="m-0 font-serif font-medium text-[34px] text-ink">
            {socialStrip.heading}{' '}
            <em className="text-sage">{socialStrip.handle}</em>
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {socialStrip.tiles.map((scene, i) => {
            const Scene = sceneMap[scene];
            return (
              <div key={i} className="flex-[1_1_150px] min-w-0">
                <div
                  className="w-full overflow-hidden rounded-[6px]"
                  style={{ aspectRatio: '1 / 1' }}
                >
                  <Scene
                    role="img"
                    aria-label="Placeholder social post"
                    width="100%"
                    height="100%"
                    style={{ display: 'block' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
