import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_ASSETS, COMPANY_INFO } from '../data/companyData';

export type ActiveView = 'home' | 'design-system';

interface HeaderProps {
  activeView: ActiveView;
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onCareersClick: () => void;
}

const NAV_LINKS: { label: string; sectionId: string; isCareers?: boolean }[] = [
  { label: 'Home', sectionId: 'top' },
  { label: 'About Us', sectionId: 'about' },
  { label: 'Services', sectionId: 'services' },
  { label: 'Industries', sectionId: 'industries' },
  { label: 'Products', sectionId: 'products' },
  { label: 'Insights', sectionId: 'insights' },
  { label: 'Careers', sectionId: 'contact', isCareers: true },
  { label: 'Contact Us', sectionId: 'contact' },
];

const SCROLL_SPY_SECTIONS: { id: string; label: string }[] = [
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'products', label: 'Products' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({ activeView, onNavigateView, onCareersClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeNavLabel, setActiveNavLabel] = useState<string>('Home');

  // Prevent scroll-spy from overriding a freshly clicked link (especially Careers) while smooth-scrolling
  const clickLockUntilRef = useRef<number>(0);
  const stickyCareersRef = useRef<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 36);

      if (activeView !== 'home') return;
      if (Date.now() < clickLockUntilRef.current) return;

      if (y < 220) {
        stickyCareersRef.current = false;
        setActiveNavLabel('Home');
        return;
      }

      const probeY = 160;
      let matched = 'Home';
      for (const sec of SCROLL_SPY_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          matched = sec.label;
        }
      }

      // Preserve 'Careers' highlight while user remains in the Contact/Careers inquiry section
      if (matched === 'Contact Us' && stickyCareersRef.current) {
        setActiveNavLabel('Careers');
      } else {
        if (matched !== 'Contact Us') {
          stickyCareersRef.current = false;
        }
        setActiveNavLabel(matched);
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeView]);

  const handleNavClick = (label: string, sectionId: string, isCareers?: boolean) => {
    setMobileMenuOpen(false);
    setActiveNavLabel(label);
    stickyCareersRef.current = Boolean(isCareers);
    clickLockUntilRef.current = Date.now() + 1000;

    if (isCareers) {
      onCareersClick();
      return;
    }
    onNavigateView('home', sectionId);
  };

  const elevatedGlass = isScrolled || activeView !== 'home';

  return (
    <header className="fixed top-2.5 sm:top-3 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 xl:px-12 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-[1680px] mx-auto rounded-full border transition-all duration-300 ${
          elevatedGlass
            ? 'bg-[#081226]/84 backdrop-blur-2xl border-white/18 shadow-[0_16px_44px_-12px_rgba(2,6,16,0.75)]'
            : 'bg-white/[0.08] backdrop-blur-2xl border-white/22 shadow-[0_12px_36px_-10px_rgba(4,9,20,0.45)]'
        }`}
      >
        <div className="pl-1.5 pr-3 sm:pr-4 lg:pr-5 h-[68px] lg:h-[74px] flex items-center justify-between gap-4">
          {/* Zone 1: Prominent Official Horizontal Brand Logo Flush in Top-Left Corner */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('Home', 'top');
            }}
            aria-label={`${COMPANY_INFO.legalName} — Home`}
            className="inline-flex items-center shrink-0 rounded-full bg-[#F2F7FF] border-2 border-[#7AA7F9] ring-1 ring-[#F26522]/75 px-4 sm:px-5 h-[58px] lg:h-[64px] shadow-[0_6px_18px_-4px_rgba(0,0,0,0.45)] hover:bg-[#F8FBFF] hover:border-[#93C5FD] transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7AA7F9]"
          >
            {!logoError ? (
              <img
                src={BRAND_ASSETS.logoHorizontal}
                alt={COMPANY_INFO.legalName}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-11 sm:h-12 lg:h-[54px] w-auto object-contain mix-blend-multiply brightness-[1.32] contrast-[1.48] saturate-[2.35]"
              />
            ) : (
              <span className="font-display text-lg font-bold tracking-tight text-[#0046B8] whitespace-nowrap">
                TASLA SOFT
              </span>
            )}
          </a>

          {/* Zone 2: Glass Navigation Links with Smooth Gliding Active Pill */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-1.5 text-[13px] font-medium text-white/85"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeView === 'home' && activeNavLabel === item.label;
              return (
                <a
                  key={item.label}
                  href={`#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.label, item.sectionId, item.isCareers);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white/16 border border-white/24 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Crisp Pill Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('Contact Us', 'contact')}
              className="whitespace-nowrap shrink-0 bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-[13px] font-semibold px-4 xl:px-5 py-2.5 rounded-full shadow-[0_4px_16px_-4px_rgba(0,0,0,0.35)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
            >
              Request a Consultation
            </button>
          </div>

          {/* Mobile / Tablet Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/18 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Floating Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto lg:hidden mt-2.5 w-full max-w-[1680px] mx-auto rounded-2xl bg-[#081226]/92 backdrop-blur-2xl border border-white/18 px-5 py-4 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.75)]"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeView === 'home' && activeNavLabel === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.label, item.sectionId, item.isCareers)}
                    className={`text-left min-h-[44px] px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white font-semibold border border-white/20'
                        : 'text-white/85 hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateView('design-system');
                }}
                className={`text-left min-h-[44px] px-3.5 rounded-xl text-[15px] font-medium transition-colors ${
                  activeView === 'design-system'
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-white/85 hover:bg-white/12 hover:text-white'
                }`}
              >
                Brand &amp; Design System
              </button>
              <div className="pt-3 mt-2 border-t border-white/12">
                <button
                  type="button"
                  onClick={() => handleNavClick('Contact Us', 'contact')}
                  className="w-full min-h-[44px] bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-150"
                >
                  Request a Consultation
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
