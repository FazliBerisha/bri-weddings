import { Header } from '@/components/sections/Header';
import { Hero } from '@/components/sections/Hero';
import { SageStrip } from '@/components/sections/SageStrip';
import { RecentWeddings } from '@/components/sections/RecentWeddings';
import { FeaturedFilm } from '@/components/sections/FeaturedFilm';
import { WhatWeOffer } from '@/components/sections/WhatWeOffer';
import { MeetTheTeam } from '@/components/sections/MeetTheTeam';
import { SocialStrip } from '@/components/sections/SocialStrip';
import { Testimonial } from '@/components/sections/Testimonial';
import { InquireSection } from '@/components/sections/InquireSection';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <SageStrip />
        <RecentWeddings />
        <FeaturedFilm />
        <WhatWeOffer />
        <MeetTheTeam />
        <SocialStrip />
        <Testimonial />
        <InquireSection />
      </main>
      <Footer />
    </>
  );
}
