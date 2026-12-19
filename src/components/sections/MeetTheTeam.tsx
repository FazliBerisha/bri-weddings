import Image from 'next/image';
import { team } from '@/content/site';

export function MeetTheTeam() {
  return (
    <section id="team" aria-labelledby="team-heading">
      <div className="wrap py-26">
        {/* Centered header */}
        <div className="text-center mb-14">
          <p className="eyebrow">{team.eyebrow}</p>
          <h2
            id="team-heading"
            className="mt-3.5 m-0 font-serif font-medium text-[46px] text-ink"
          >
            {team.heading}
          </h2>
        </div>

        {/* Two portrait columns */}
        <div className="flex flex-wrap gap-10 items-start justify-center">
          {/* Lead photographer — larger */}
          <div className="flex-[1.25_1_340px] min-w-0 max-w-[640px]">
            <div
              className="w-full overflow-hidden arch bg-pale-sage relative"
              style={{ aspectRatio: '4 / 5' }}
            >
              <Image
                src={team.lead.image}
                alt={team.lead.alt}
                fill
                sizes="(max-width: 767px) 100vw, 640px"
                className="object-cover block"
                style={{
                  objectPosition: '54% 24%',
                  transform: 'scale(1.45)',
                  transformOrigin: '56% 22%',
                }}
              />
            </div>
            <div className="text-center mt-5">
              <p className="eyebrow" style={{ letterSpacing: '0.2em' }}>
                {team.lead.role}
              </p>
              <h3 className="mt-2 mb-2.5 font-serif font-medium text-[38px] text-ink">
                {team.lead.name}
              </h3>
              <p className="m-0 mx-auto max-w-[400px] leading-[1.65] text-muted text-[16px]">
                {team.lead.bio}
              </p>
            </div>
          </div>

          {/* Second shooter — smaller */}
          <div className="flex-[1_1_280px] min-w-0 max-w-[520px]">
            <div
              className="w-full overflow-hidden arch bg-blush relative"
              style={{ aspectRatio: '4 / 5' }}
            >
              <Image
                src={team.second.image}
                alt={team.second.alt}
                fill
                sizes="(max-width: 767px) 100vw, 520px"
                className="object-cover block"
                style={{ objectPosition: '52% 26%' }}
              />
            </div>
            <div className="text-center mt-5">
              <p className="eyebrow" style={{ letterSpacing: '0.2em' }}>
                {team.second.role}
              </p>
              <h3 className="mt-2 mb-2.5 font-serif font-medium text-[34px] text-ink">
                {team.second.name}
              </h3>
              <p className="m-0 mx-auto max-w-[340px] leading-[1.65] text-muted text-[16px]">
                {team.second.bio}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
