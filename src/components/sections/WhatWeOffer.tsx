import { packages } from '@/content/site';

export function WhatWeOffer() {
  return (
    <section id="invest" aria-labelledby="invest-heading" className="bg-mist">
      <div className="wrap py-22">
        {/* Centered header */}
        <div className="text-center mb-12">
          <p className="eyebrow">What we offer</p>
          <h2
            id="invest-heading"
            className="mt-3.5 m-0 font-serif font-medium text-[46px] text-ink"
          >
            Photography, content, or both
          </h2>
        </div>

        {/* Package cards */}
        <div className="flex flex-wrap gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`flex-[1_1_300px] min-w-0 rounded-[8px] p-11 ${
                pkg.featured
                  ? 'bg-sage text-cream'
                  : 'bg-cream text-ink'
              }`}
            >
              <h3 className="m-0 mb-3.5 font-serif font-medium text-[34px]">
                {pkg.name}
              </h3>
              <p
                className={`m-0 mb-6 leading-[1.65] ${
                  pkg.featured ? 'text-cream' : 'text-muted'
                }`}
              >
                {pkg.description}
              </p>
              <p
                className={`text-[15px] tracking-[.04em] ${
                  pkg.featured ? 'text-cream' : 'text-sage'
                }`}
              >
                From {pkg.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
