import { testimonial } from '@/content/site';

export function Testimonial() {
  return (
    <section aria-label="Testimonial" className="bg-mist">
      <div className="wrap py-24">
        <div className="max-w-[760px] mx-auto text-center">
          <blockquote>
            <p className="m-0 font-serif italic text-[clamp(28px,3.4vw,40px)] leading-[1.3] text-ink">
              {testimonial.quote}
            </p>
            <footer className="mt-7 text-[14px] tracking-[.16em] uppercase text-sage">
              {testimonial.attribution}
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
