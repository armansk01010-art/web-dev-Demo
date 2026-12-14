import { ArrowDownRight } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  const handleExplore = () => {
    const el = document.querySelector('#disciplines');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="overview"
      className="relative flex min-h-[calc(100svh-4rem)] items-center bg-[#F7F3EC] py-12 md:min-h-[calc(100svh-5rem)] md:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Text Column */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div
              data-hero-fade
              className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C7F70]"
            >
              <span>Architectural Monograph</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Edition 01</span>
            </div>

            <h1 className="overflow-hidden font-serif text-[clamp(3rem,8.5vw,6.75rem)] font-light leading-[1.03] tracking-[-0.02em] text-[#0F0E0D] text-balance">
              <span data-hero-line className="inline-block">
                Demo{' '}
              </span>
              <span data-hero-line className="inline-block">
                <em className="font-light italic text-[#8C7F70]">Project</em>
              </span>
            </h1>

            <p
              data-hero-fade
              className="mt-7 max-w-[42ch] text-[16px] leading-[1.65] text-[#1C1B19]/75 md:mt-8 md:text-[18px]"
            >
              A study in spatial restraint, honed limestone, and measured
              daylight. Built with quiet proportions where every surface earns
              its place.
            </p>

            <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-6 md:mt-11">
              <button
                type="button"
                onClick={handleExplore}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-3 whitespace-nowrap rounded-[2px] bg-[#1C1B19] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EC] transition-colors duration-300 hover:bg-[#0F0E0D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88B5A]"
              >
                <span>Explore Disciplines</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#A88B5A]" strokeWidth={1.25} />
              </button>

              <a
                href="#philosophy"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#philosophy')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="editorial-underline min-h-[44px] inline-flex items-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1B19]/80 hover:text-[#0F0E0D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A88B5A]"
              >
                Read Statement
              </a>
            </div>
          </div>

          {/* Architectural Photography Column */}
          <div className="lg:col-span-7">
            <div data-hero-reveal className="relative">
              <EditorialImage
                src="/src/assets/images/hero_architectural_space_1797231632825.jpg"
                alt="Sunlit travertine architectural gallery with sculpted plaster archway and pale oak bench"
                width={1600}
                height={900}
                aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                priority
                fallbackLabel="Demo Project · Pavilion Study"
                innerClassName="hero-parallax-img"
              />
            </div>

            <div
              data-hero-fade
              className="mt-4 flex items-baseline justify-between border-b border-[#1C1B19]/10 pb-3 text-xs text-[#8C7F70]"
            >
              <span className="font-serif text-base font-light tabular-nums text-[#1C1B19]">
                01
              </span>
              <span className="tracking-[0.04em]">
                Travertine Courtyard &amp; Sculpted Plaster Passage
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
