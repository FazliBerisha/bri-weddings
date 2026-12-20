'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { team } from '@/content/site';

export function MeetTheTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="team" aria-labelledby="team-heading">
      <div className="wrap py-26" ref={ref}>
        {/* Header */}
        <div
          className="text-center mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 1s ease, transform 1s ease',
          }}
        >
          <p className="eyebrow">{team.eyebrow}</p>
          <h2
            id="team-heading"
            className="mt-3.5 m-0 font-serif font-medium text-[46px] text-ink"
          >
            {team.heading}
          </h2>
        </div>

        <div className="flex flex-wrap gap-10 items-start justify-center">
          {/* Brizo — fades up */}
          <div
            className="flex-[1.25_1_240px] min-w-0 max-w-[420px]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0) rotate(0deg)' : 'translateX(-80px) rotate(-5deg)',
              transition: inView
                ? 'opacity 1.1s ease 0.2s, transform 1.3s cubic-bezier(0.34, 1.4, 0.64, 1) 0.2s'
                : 'none',
            }}
          >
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
            <div
              className="text-center mt-5"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.8s ease 1.2s, transform 0.8s ease 1.2s',
              }}
            >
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

          {/* Sabrina — slides in from right with spring rotation */}
          <div
            className="flex-[1_1_200px] min-w-0 max-w-[340px]"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView
                ? 'translateX(0) rotate(0deg)'
                : 'translateX(80px) rotate(5deg)',
              transition: inView
                ? 'opacity 1.1s ease 0.7s, transform 1.3s cubic-bezier(0.34, 1.4, 0.64, 1) 0.7s'
                : 'none',
            }}
          >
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
            <div
              className="text-center mt-5"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.8s ease 1.5s, transform 0.8s ease 1.5s',
              }}
            >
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
