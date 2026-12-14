import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Disciplines', href: '#disciplines' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="relative z-40 border-b border-[#1C1B19]/10 bg-[#F7F3EC]/92 backdrop-blur-sm md:sticky md:top-0">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:h-20 md:px-16 lg:px-24">
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#overview');
            }}
            className="shrink-0 whitespace-nowrap font-serif text-[22px] font-normal tracking-[-0.02em] text-[#0F0E0D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A88B5A]"
          >
            Demo Project
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="editorial-underline shrink-0 whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1B19]/80 transition-colors hover:text-[#0F0E0D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A88B5A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="hidden min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-[2px] border border-[#1C1B19]/25 bg-transparent px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#1C1B19] transition-colors duration-200 hover:border-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F7F3EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A88B5A] md:inline-flex md:items-center"
            >
              Inquire
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[2px] text-[#1C1B19] transition-colors hover:bg-[#EFE9DF] focus-visible:outline-2 focus-visible:outline-[#A88B5A] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.25} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F3EC] px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#1C1B19]/10 pb-4">
            <span className="font-serif text-[22px] font-normal tracking-[-0.02em] text-[#0F0E0D]">
              Demo Project
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[2px] text-[#1C1B19] hover:bg-[#EFE9DF] focus-visible:outline-2 focus-visible:outline-[#A88B5A]"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>
          </div>

          <nav className="flex flex-col gap-4 py-8">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[52px] items-baseline gap-5 border-b border-[#1C1B19]/10 pb-3 text-[#0F0E0D]"
              >
                <span className="font-serif text-lg font-light tabular-nums text-[#8C7F70]">
                  0{idx + 1}
                </span>
                <span className="font-serif text-4xl font-light tracking-[-0.02em]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#1C1B19]/10 pt-5">
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[2px] bg-[#1C1B19] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EC]"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
