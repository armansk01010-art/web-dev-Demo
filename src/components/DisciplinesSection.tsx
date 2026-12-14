import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface DisciplineItem {
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverables: string;
}

const DISCIPLINES: DisciplineItem[] = [
  {
    number: '01',
    title: 'Spatial Architecture',
    summary: 'Monolithic stone volumes shaped around natural sun paths and cross-ventilation.',
    detail:
      'Every commission begins with light studies across solstice angles, calibrating ceiling height, aperture depth, and limestone thermal mass so rooms stay calm without mechanical noise.',
    deliverables: 'Site Analysis · Massing Studies · Construction Documentation',
  },
  {
    number: '02',
    title: 'Interior Materiality',
    summary: 'Raw travertine, limewashed plaster, brushed bronze, and quarter-sawn oak.',
    detail:
      'Surfaces are chosen to patinate gracefully over decades rather than demand replacement. Tactile grain replaces ornamental mouldings.',
    deliverables: 'Material Library · Millwork Detailing · Custom Hardware',
  },
  {
    number: '03',
    title: 'Bespoke Object Design',
    summary: 'Architectural seating, stone plinths, and bronze luminaires made to room scale.',
    detail:
      'Furniture and lighting fixtures are drafted alongside wall elevations so proportions stay continuous from structural beam to table edge.',
    deliverables: 'Prototype Drawings · Foundry Direction · Edition Numbering',
  },
  {
    number: '04',
    title: 'Exhibition & Monograph',
    summary: 'Editorial direction, archival print catalogues, and quiet digital flagships.',
    detail:
      'Each completed work is documented in natural light and translated into disciplined typography—preserving clarity across print and screen.',
    deliverables: 'Art Direction · Archival Print · Digital Flagship',
  },
];

export function DisciplinesSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="disciplines"
      className="bg-[#F7F3EC] py-20 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C7F70]">
              Practice Scope
            </p>
            <h2
              data-reveal-up
              className="mt-4 font-serif text-[clamp(2rem,4.5vw,3.75rem)] font-light leading-[1.08] tracking-[-0.02em] text-[#0F0E0D] text-balance"
            >
              Measured <em className="font-light italic text-[#8C7F70]">disciplines</em>
            </h2>
            <p
              data-reveal-up
              className="mt-5 max-w-[34ch] text-[16px] leading-[1.65] text-[#1C1B19]/70"
            >
              Select any discipline below to examine how Demo Project moves from
              structural concept to finished surface.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-[#1C1B19]/15">
              {DISCIPLINES.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.number}
                    data-reveal-up
                    className="border-b border-[#1C1B19]/15"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="group flex min-h-[76px] w-full cursor-pointer items-start justify-between gap-6 py-7 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A88B5A]"
                    >
                      <div className="grid w-full grid-cols-1 items-baseline gap-3 md:grid-cols-12 md:gap-6">
                        <span className="font-serif text-2xl font-light tabular-nums text-[#A88B5A] md:col-span-2 md:text-3xl">
                          {item.number}
                        </span>
                        <span className="font-serif text-[28px] font-light leading-[1.15] tracking-[-0.015em] text-[#0F0E0D] md:col-span-5 md:text-[32px]">
                          {item.title}
                        </span>
                        <span className="text-[15px] leading-[1.55] text-[#1C1B19]/70 md:col-span-5">
                          {item.summary}
                        </span>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#8C7F70] transition-colors group-hover:text-[#1C1B19]"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.25} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.25} />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="grid grid-cols-1 gap-4 pb-8 md:grid-cols-12 md:gap-6">
                        <div className="hidden md:col-span-2 md:block" />
                        <div className="md:col-span-10">
                          <p className="max-w-[58ch] text-[16px] leading-[1.68] text-[#1C1B19]/80">
                            {item.detail}
                          </p>
                          <p className="mt-4 text-xs tracking-[0.08em] text-[#8C7F70]">
                            {item.deliverables}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
