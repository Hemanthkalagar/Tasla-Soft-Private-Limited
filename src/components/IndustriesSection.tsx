import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Building2, Check, Globe2 } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { INDUSTRIES_WE_SERVE } from '../data/companyData';
import { ClientLogosStrip } from './ClientLogosStrip';

interface IndustriesSectionProps {
  activeIndustryId?: string;
  onSelectIndustry?: (id: string) => void;
  onExploreIndustries: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function IndustriesSection({
  activeIndustryId,
  onSelectIndustry,
  onExploreIndustries,
}: IndustriesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const totalSectors = INDUSTRIES_WE_SERVE.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 82px', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.min(0.9999, Math.max(0, latest));
    const nextIndex = Math.min(
      totalSectors - 1,
      Math.max(0, Math.floor(clamped * totalSectors)),
    );
    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  useEffect(() => {
    if (!activeIndustryId) return;
    const foundIdx = INDUSTRIES_WE_SERVE.findIndex(
      (item) => item.id === activeIndustryId,
    );
    if (foundIdx !== -1) {
      setActiveIndex(foundIdx);
    }
  }, [activeIndustryId]);

  const scrollToStep = (targetIdx: number) => {
    const safeIdx = Math.min(totalSectors - 1, Math.max(0, targetIdx));
    onSelectIndustry?.(INDUSTRIES_WE_SERVE[safeIdx].id);
    setActiveIndex(safeIdx);

    const trackEl = trackRef.current;
    if (!trackEl) return;

    const rect = trackEl.getBoundingClientRect();
    const trackAbsoluteTop = rect.top + window.scrollY;
    const stickyOffset = 82;
    const travelDistance = Math.max(
      1,
      trackEl.offsetHeight - (window.innerHeight - stickyOffset),
    );
    const segmentFraction = (safeIdx + 0.35) / totalSectors;
    const targetScrollY =
      trackAbsoluteTop - stickyOffset + segmentFraction * travelDistance;

    window.scrollTo({
      top: Math.max(0, targetScrollY),
      behavior: 'smooth',
    });
  };

  const activeIndustry = INDUSTRIES_WE_SERVE[activeIndex] ?? INDUSTRIES_WE_SERVE[0];
  const imgFailed = Boolean(failedImages[activeIndustry.id]);

  return (
    <section
      id="industries"
      className="relative bg-transparent border-b border-white/10 text-white pt-4 lg:pt-6 scroll-mt-20 overflow-x-clip"
    >
      {/* Ambient Light Depth Behind Frosted Glass */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-28 left-[-8%] w-[460px] h-[460px] rounded-full bg-[#0046B8]/24 blur-[130px]" />
        <div className="absolute bottom-36 right-[-6%] w-[420px] h-[420px] rounded-full bg-[#D94E04]/18 blur-[130px]" />
      </div>

      {/* Full Scroll-Driven Stage: Heading + Tabs + Fixed-Height Card + Progress + Logos Stay Pinned Together */}
      <div
        ref={trackRef}
        className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 h-[390vh]"
      >
        {/* Invisible Scroll Anchors */}
        {INDUSTRIES_WE_SERVE.map((industry, idx) => (
          <div
            key={industry.id}
            id={`industry-${industry.id}`}
            aria-hidden="true"
            style={{ top: `${(idx / totalSectors) * 78}%` }}
            className="absolute left-0 w-px h-px pointer-events-none scroll-mt-24"
          />
        ))}

        {/* Sticky Frosted Glass Showcase — Heading & Full Showcase Stay Visible Across All 7 Industries */}
        <div className="sticky top-[82px] py-3 lg:py-3.5 xl:py-4 flex flex-col gap-2.5 lg:gap-3 xl:gap-3.5">
          {/* Pinned Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="shrink-0 flex flex-col lg:flex-row lg:items-end justify-between gap-3 pb-2.5 lg:pb-3 border-b border-white/12"
          >
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#7AA7F9]">
                <Globe2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Industries We Serve</span>
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-[28px] xl:text-[34px] font-bold text-white tracking-[-0.02em] leading-[1.15] text-balance">
                Delivering Solutions Across Industries
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-[1.5] text-[#CBD5E1]">
                Our solutions support organisations across multiple industries by aligning technology
                with sector-specific operational needs.
              </p>
            </div>

            <button
              type="button"
              onClick={onExploreIndustries}
              className="group whitespace-nowrap shrink-0 self-start lg:self-auto inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-xl border border-white/25 text-white text-xs sm:text-sm font-medium px-4 py-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
            >
              <span>Explore Industries</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
                aria-hidden="true"
              />
            </button>
          </motion.div>

          {/* Top Frosted Glass Industry Navigation Bar — Stable Width Across All 7 Tabs */}
          <div
            role="tablist"
            aria-label="Industries navigation"
            className="shrink-0 relative z-20 w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max lg:w-full items-center justify-between gap-1 rounded-full bg-white/[0.06] backdrop-blur-2xl border border-white/15 p-1">
              {INDUSTRIES_WE_SERVE.map((industry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={industry.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => scrollToStep(idx)}
                    className={`whitespace-nowrap shrink-0 lg:flex-auto text-center px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                      isActive
                        ? 'bg-white text-[#0B162C] shadow-sm'
                        : 'text-white/75 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {industry.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Stage: Fixed-Height Frosted Glass Card (Zero Vertical or Horizontal Shift Between Cards) */}
          <div className="relative z-10 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="w-full lg:h-[350px] xl:h-[380px] rounded-2xl bg-white/[0.055] backdrop-blur-2xl border border-white/15 p-4 sm:p-5 lg:p-6 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.65)] overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-7 items-stretch h-full min-h-0">
                  {/* LEFT SIDE: Bespoke High-Res Industry Image */}
                  <div className="lg:col-span-5 min-h-0 flex">
                    <div className="relative aspect-[16/10] lg:aspect-auto w-full lg:h-full rounded-xl overflow-hidden border border-white/16 bg-[#0B162C] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.6)]">
                      {!imgFailed ? (
                        <motion.img
                          key={activeIndustry.imageUrl}
                          src={activeIndustry.imageUrl}
                          alt={activeIndustry.title}
                          referrerPolicy="no-referrer"
                          initial={{ scale: 1.03, opacity: 0.88 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [activeIndustry.id]: true,
                            }))
                          }
                          className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                      ) : (
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-[#0046B8]/40 via-[#0B162C] to-[#D94E04]/30 flex flex-col items-center justify-center p-6 text-center">
                          <Building2 className="w-10 h-10 text-[#7AA7F9]" aria-hidden="true" />
                          <span className="mt-2 font-display text-sm font-semibold text-white">
                            {activeIndustry.title}
                          </span>
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1D]/45 via-transparent to-transparent"
                      />
                    </div>
                  </div>

                  {/* RIGHT SIDE: Clean, Structured Non-Clumsy Sector Matter */}
                  <div className="lg:col-span-7 min-h-0 flex flex-col justify-center">
                    <h3 className="font-display text-xl sm:text-2xl xl:text-[28px] font-bold text-white leading-[1.15] tracking-[-0.02em] text-balance">
                      {activeIndustry.title}
                    </h3>

                    <p className="mt-2 text-[13px] xl:text-[14.5px] leading-[1.55] text-[#E2E8F0]">
                      {activeIndustry.extendedMatter[0]}
                    </p>

                    <p className="mt-2 text-xs xl:text-[13.5px] leading-[1.52] text-[#94A3B8]">
                      {activeIndustry.extendedMatter[1]}
                    </p>

                    {/* Structured 2x2 Key Solutions Grid */}
                    <div className="mt-3.5 pt-3 border-t border-white/12">
                      <p className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#7AA7F9] mb-2">
                        Structured Solutions
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {activeIndustry.keySolutions.map((solution) => (
                          <li
                            key={solution}
                            className="flex items-center gap-2 rounded-xl bg-white/[0.045] border border-white/10 px-3 py-2 text-xs xl:text-[13px] font-medium text-white/95"
                          >
                            <Check
                              className="w-3.5 h-3.5 text-[#F26522] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{solution}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subtle Bottom Scroll Progress Line */}
          <div className="shrink-0 flex items-center gap-2">
            {INDUSTRIES_WE_SERVE.map((industry, idx) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => scrollToStep(idx)}
                aria-label={`Jump to ${industry.title}`}
                className="flex-1 py-0.5 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] rounded-xs"
              >
                <div className="h-[3px] w-full rounded-full bg-white/12 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-full bg-[#F26522]'
                        : idx < activeIndex
                          ? 'w-full bg-[#7AA7F9]/65'
                          : 'w-0 group-hover:w-full bg-white/30'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Continuous Scrolling Client Logos Directly Inside the Industries Showcase */}
          <div className="shrink-0">
            <ClientLogosStrip embedded />
          </div>
        </div>
      </div>
    </section>
  );
}
