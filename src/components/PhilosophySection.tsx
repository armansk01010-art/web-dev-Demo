import { EditorialImage } from './EditorialImage';

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="border-y border-[#1C1B19]/10 bg-[#EFE9DF] py-20 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Material Study Image (Cols 1-6) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div data-clip-reveal>
              <EditorialImage
                src="/src/assets/images/editorial_material_detail_1797231633111.jpg"
                alt="Honed beige travertine stone blocks, raw linen cloth, and brushed bronze vessel in natural window light"
                width={1200}
                height={900}
                aspectClass="aspect-[4/3]"
                fallbackLabel="Material Palette · Travertine & Bronze"
                innerClassName="philosophy-parallax-img"
              />
            </div>

            <div className="mt-4 flex items-baseline justify-between border-b border-[#1C1B19]/10 pb-3 text-xs text-[#8C7F70]">
              <span className="font-serif text-base font-light tabular-nums text-[#1C1B19]">
                02
              </span>
              <span className="tracking-[0.04em]">
                Honed Travertine, Raw Linen &amp; Cast Bronze
              </span>
            </div>
          </div>

          {/* Editorial Copy (Cols 8-12) */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8C7F70]">
              Material Philosophy
            </p>
            <h2
              data-reveal-up
              className="mt-4 font-serif text-[clamp(2rem,4.6vw,3.85rem)] font-light leading-[1.08] tracking-[-0.02em] text-[#0F0E0D] text-balance"
            >
              Quiet permanence over <em className="font-light italic text-[#8C7F70]">excess</em>
            </h2>

            <div className="mt-7 space-y-5 text-[16px] leading-[1.68] text-[#1C1B19]/80 md:text-[17px]">
              <p data-reveal-up className="max-w-[54ch]">
                Demo Project strips away ornament until only proportion, shadow,
                and honest texture remain. Every surface is selected to soften
                with age rather than resist use.
              </p>
              <p data-reveal-up className="max-w-[54ch]">
                Light is treated as a structural material—guided across matte
                plaster and porous limestone to mark the quiet passage of the
                day.
              </p>
            </div>

            <dl
              data-reveal-up
              className="mt-10 grid grid-cols-2 gap-8 border-t border-[#1C1B19]/12 pt-7"
            >
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8C7F70]">
                  Primary Stone
                </dt>
                <dd className="mt-1.5 font-serif text-2xl font-light text-[#0F0E0D]">
                  Roman Travertine
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8C7F70]">
                  Metalwork
                </dt>
                <dd className="mt-1.5 font-serif text-2xl font-light text-[#0F0E0D]">
                  Unlacquered Bronze
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
