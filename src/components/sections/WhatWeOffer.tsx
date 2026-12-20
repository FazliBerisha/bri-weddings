'use client';

import { useState } from 'react';
import Image from 'next/image';
import { packages, team } from '@/content/site';

export function WhatWeOffer() {
  const [withSabrina, setWithSabrina] = useState(false);

  const [photography, contentCreation, pairing] = packages;

  return (
    <section id="invest" aria-labelledby="invest-heading" className="bg-mist">
      <div className="wrap py-22">
        <div className="text-center mb-12">
          <p className="eyebrow">What we offer</p>
          <h2
            id="invest-heading"
            className="mt-3.5 m-0 font-serif font-medium text-[46px] text-ink"
          >
            Photography, or the full experience
          </h2>
        </div>

        <div className="flex flex-wrap gap-8">
          {/* Photography — Bri's base package */}
          <div className="flex-[1_1_300px] min-w-0 rounded-[8px] p-11 bg-cream text-ink flex flex-col">
            <p className="eyebrow mb-3">Base package</p>
            <h3 className="m-0 mb-3.5 font-serif font-medium text-[34px]">
              {photography.name}
            </h3>
            <p className="m-0 mb-6 leading-[1.65] text-muted flex-1">
              {photography.description}
            </p>
            <p className="text-[15px] tracking-[.04em] text-sage">
              From {photography.price}
            </p>
          </div>

          {/* Sabrina — add-on card */}
          <button
            type="button"
            onClick={() => setWithSabrina((v) => !v)}
            aria-pressed={withSabrina}
            className={`flex-[1_1_300px] min-w-0 rounded-[8px] p-11 text-left transition-all duration-300 cursor-pointer border-2 flex flex-col ${
              withSabrina
                ? 'border-sage bg-pale-sage shadow-lg shadow-sage/10'
                : 'border-dashed border-light-sage bg-cream hover:border-sage/50'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="eyebrow">Add-on</p>
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                  withSabrina ? 'bg-sage border-sage' : 'border-light-sage'
                }`}
              >
                {withSabrina && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </div>
            <h3 className="m-0 mb-3.5 font-serif font-medium text-[34px] text-ink">
              {contentCreation.name}
            </h3>
            <p className="m-0 mb-6 leading-[1.65] text-muted flex-1">
              {contentCreation.description}
            </p>
            <p className="text-[15px] tracking-[.04em] text-sage">
              From {contentCreation.price}
            </p>
          </button>
        </div>

        {/* The Pairing — animated reveal */}
        <div
          className="overflow-hidden transition-all duration-500"
          style={{
            maxHeight: withSabrina ? '400px' : '0px',
            opacity: withSabrina ? 1 : 0,
            marginTop: withSabrina ? '32px' : '0px',
          }}
          aria-hidden={!withSabrina}
        >
          <div className="rounded-[8px] bg-sage text-cream p-11">
            <div className="flex items-center gap-4 mb-6">
              <div className="rounded-full overflow-hidden border-2 border-cream/60 w-11 h-11 shrink-0">
                <Image
                  src={team.lead.image}
                  width={44}
                  height={44}
                  className="object-cover w-full h-full"
                  style={{ transform: 'scale(1.6)', transformOrigin: '56% 22%' }}
                  alt="Brizo"
                />
              </div>
              <div className="rounded-full overflow-hidden border-2 border-cream/60 w-11 h-11 shrink-0 -ml-4">
                <Image
                  src={team.second.image}
                  width={44}
                  height={44}
                  className="object-cover w-full h-full"
                  style={{ objectPosition: '52% 26%' }}
                  alt="Sabrina"
                />
              </div>
              <p className="eyebrow text-pale-sage">Your selection</p>
            </div>
            <h3 className="m-0 mb-3.5 font-serif font-medium text-[34px] text-cream">
              {pairing.name}
            </h3>
            <p className="m-0 mb-6 leading-[1.65] text-cream/80 max-w-[560px]">
              {pairing.description}
            </p>
            <p className="text-[15px] tracking-[.04em] text-pale-sage">
              From {pairing.price}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
