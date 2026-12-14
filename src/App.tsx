import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, MapPin } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PhilosophySection } from './components/PhilosophySection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { InquirySection } from './components/InquirySection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-hero-line], [data-hero-fade], [data-reveal-up]', {
          opacity: 1,
          y: 0,
        });
        gsap.set('[data-hero-reveal], [data-clip-reveal]', {
          clipPath: 'inset(0 0 0% 0)',
          opacity: 1,
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero entrance (under 1.5s total)
        const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        heroTl
          .from('[data-hero-line]', {
            y: 36,
            opacity: 0,
            duration: 1.0,
            stagger: 0.1,
          })
          .from(
            '[data-hero-fade]',
            {
              y: 22,
              opacity: 0,
              duration: 0.9,
              stagger: 0.08,
            },
            '-=0.7'
          )
          .fromTo(
            '[data-hero-reveal]',
            { clipPath: 'inset(0 0 100% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'expo.out' },
            0.15
          )
          .from(
            '.hero-parallax-img',
            { scale: 1.12, duration: 1.35, ease: 'expo.out' },
            0.15
          );

        // Scroll reveals (trigger once)
        gsap.utils.toArray<HTMLElement>('[data-reveal-up]').forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });

        // Clip reveal on secondary photography
        gsap.utils.toArray<HTMLElement>('[data-clip-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: 'inset(0 0 100% 0)' },
            {
              clipPath: 'inset(0 0 0% 0)',
              duration: 1.2,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 82%',
                once: true,
              },
            }
          );
        });
      });

      // Subtle desktop-only parallax
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.hero-parallax-img', {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#overview',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.philosophy-parallax-img', {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: '#philosophy',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#F7F3EC] text-[#1C1B19] pb-14 md:pb-0">
      <Navbar />

      <main>
        <HeroSection />
        <PhilosophySection />
        <DisciplinesSection />
        <InquirySection />
      </main>

      <footer className="border-t border-[#F7F3EC]/10 bg-[#1C1B19] py-10 text-[#D9CFC0]/70">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 md:flex-row md:items-center md:px-16 lg:px-24">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="font-serif text-xl font-light text-[#F7F3EC]">
              Demo Project
            </span>
            <span className="text-xs tracking-[0.04em]">
              14 Mercer Courtyard · Mon–Fri 09:30–18:00
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em]">
            <a
              href="https://maps.google.com/?q=14+Mercer+Street+New+York"
              target="_blank"
              rel="noreferrer"
              className="editorial-underline text-[#D9CFC0]/80 hover:text-[#F7F3EC]"
            >
              Directions
            </a>
            <a
              href="tel:+12125550148"
              className="editorial-underline tabular-nums text-[#D9CFC0]/80 hover:text-[#F7F3EC]"
            >
              +1 (212) 555-0148
            </a>
            <span className="text-[#8C7F70]">© 2026</span>
          </div>
        </div>
      </footer>

      {/* Discreet mobile sticky action bar (<= 52px, well within 15% cap) */}
      <div
        aria-label="Quick studio actions"
        className="fixed inset-x-0 bottom-0 z-30 grid h-12 grid-cols-2 border-t border-[#1C1B19]/15 bg-[#F7F3EC]/95 backdrop-blur-sm md:hidden"
      >
        <a
          href="tel:+12125550148"
          className="flex min-h-[44px] items-center justify-center gap-2 border-r border-[#1C1B19]/12 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1B19]"
        >
          <Phone className="h-3.5 w-3.5 text-[#8C7F70]" strokeWidth={1.25} />
          <span>Call</span>
        </a>
        <a
          href="https://maps.google.com/?q=14+Mercer+Street+New+York"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1B19]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#8C7F70]" strokeWidth={1.25} />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
