import { useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Cloud,
  Code2,
  Cpu,
  MapPin,
  Radio,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_IMAGES,
  TECH_CAPABILITIES,
  type TechCapabilityId,
} from '../data/companyData';

interface CapabilitiesSectionProps {
  onExploreCapabilities?: () => void;
  onSelectIndustry?: (industryId: string) => void;
}

const CAPABILITY_ICONS: Record<TechCapabilityId, typeof Cpu> = {
  'iot-systems': Radio,
  'gis-geospatial': MapPin,
  'software-engineering': Code2,
  'cloud-analytics': Cloud,
};

const CAPABILITY_BACKDROPS: Record<TechCapabilityId, string> = {
  'iot-systems': '/src/assets/images/industry_automotive_1795585429221.jpg',
  'gis-geospatial': '/src/assets/images/industry_gis_1795756950874.jpg',
  'software-engineering': PORTFOLIO_IMAGES.softwareEngineering,
  'cloud-analytics': PORTFOLIO_IMAGES.digitalSolutions,
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function CapabilitiesSection(_props: CapabilitiesSectionProps) {
  const [hoveredId, setHoveredId] = useState<TechCapabilityId | null>(null);
  const [pinnedId, setPinnedId] = useState<TechCapabilityId | null>(null);
  const [spotlights, setSpotlights] = useState<Record<string, { x: number; y: number }>>({});
  const ignoreHoverUntilRef = useRef(0);

  const activeId = hoveredId ?? pinnedId;

  const handleCardClick = (id: TechCapabilityId) => {
    setPinnedId((prev) => (prev === id ? null : id));
  };

  const handleNextCard = (e: MouseEvent<HTMLButtonElement>, currentIdx: number) => {
    e.stopPropagation();
    const nextCapability = TECH_CAPABILITIES[(currentIdx + 1) % TECH_CAPABILITIES.length];
    ignoreHoverUntilRef.current = performance.now() + 400;
    setHoveredId(null);
    setPinnedId(nextCapability.id);
  };

  const handlePointerMove = (id: TechCapabilityId, e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlights((prev) => ({
      ...prev,
      [id]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    }));
  };

  return (
    <section
      id="capabilities"
      className="relative bg-transparent text-white border-b border-white/10 py-20 lg:py-24 scroll-mt-24 overflow-hidden"
    >
      {/* Ambient Atmospheric Depth Orbs for Authentic Glassmorphism Refraction */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[12%] w-[440px] h-[440px] rounded-full bg-[#0046B8]/28 blur-[120px]" />
        <div className="absolute bottom-[-110px] right-[8%] w-[420px] h-[420px] rounded-full bg-[#D94E04]/22 blur-[130px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs sm:text-[13px] font-semibold tracking-[0.12em] text-[#7AA7F9]">
            Our Core Technology Capabilities
          </p>
          <h2
            className="mt-3 font-display font-bold text-white tracking-[-0.025em] leading-[1.15] text-balance"
            style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)' }}
          >
            Technology That Drives Business Progress
          </h2>
          <p className="mt-3.5 text-base leading-[1.65] text-[#CBD5E1] max-w-3xl mx-auto">
            We combine engineering expertise, digital technologies and intelligent solutions to help
            organisations modernise operations, connect systems, transform data and build scalable
            digital infrastructure.
          </p>
        </motion.div>

        {/* Four Compact, Well-Proportioned Frosted Glass Wake-Up Cards */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') {
              setHoveredId(null);
            }
          }}
          className="mt-12 flex flex-col lg:flex-row items-stretch gap-4 lg:h-[385px]"
        >
          {TECH_CAPABILITIES.map((capability, idx) => {
            const Icon = CAPABILITY_ICONS[capability.id];
            const isAwake = activeId === capability.id;
            const hasActiveSibling = activeId !== null && !isAwake;
            const spot = spotlights[capability.id];
            const backdropSrc = CAPABILITY_BACKDROPS[capability.id];

            return (
              <motion.div
                key={capability.id}
                layout
                transition={{
                  layout: { type: 'spring', stiffness: 260, damping: 29, mass: 0.9 },
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && performance.now() > ignoreHoverUntilRef.current) {
                    setHoveredId(capability.id);
                  }
                }}
                onMouseMove={(e) => handlePointerMove(capability.id, e)}
                onClick={() => handleCardClick(capability.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(capability.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isAwake}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer select-none transition-[background-color,border-color,box-shadow,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                  isAwake
                    ? 'lg:flex-[3.05] bg-[#0B162C]/65 backdrop-blur-2xl border border-[#7AA7F9]/60 shadow-[0_24px_60px_-16px_rgba(0,70,184,0.6),0_0_32px_-12px_rgba(242,101,34,0.38)] lg:-translate-y-1'
                    : hasActiveSibling
                      ? 'lg:flex-[0.85] bg-white/[0.04] backdrop-blur-xl border border-white/12 hover:border-white/28 opacity-80 hover:opacity-100'
                      : 'lg:flex-1 bg-white/[0.05] backdrop-blur-xl border border-white/16 hover:border-[#7AA7F9]/55 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.65)]'
                }`}
              >
                {/* Real Atmospheric Photo Depth Layer Behind Frosted Glass (High Brightness) */}
                <img
                  src={backdropSrc}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center brightness-[1.28] contrast-[1.06] saturate-[1.12] transition-all duration-500 ${
                    isAwake
                      ? 'opacity-65 scale-105'
                      : 'opacity-85 group-hover:opacity-95 scale-100 group-hover:scale-105'
                  }`}
                />

                {/* Targeted Frosted Glass Tint Scrim (Clear & Bright Top, Readable Bottom) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-all duration-300 ${
                    isAwake
                      ? 'bg-gradient-to-br from-[#071022]/78 via-[#0B162C]/68 to-[#0046B8]/30 backdrop-blur-[5px]'
                      : 'bg-gradient-to-t from-[#060D1D]/92 via-[#071022]/28 to-transparent group-hover:via-[#071022]/18'
                  }`}
                />

                {/* Top Specular Frosted Glass Edge */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300 ${
                    isAwake
                      ? 'opacity-100 bg-gradient-to-r from-transparent via-white/80 to-transparent'
                      : 'opacity-50 bg-gradient-to-r from-transparent via-white/45 to-transparent'
                  }`}
                />

                {/* Interactive Cursor-Following Specular Glass Sheen */}
                {spot && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: isAwake ? 0.9 : 0.6,
                      background: `radial-gradient(280px circle at ${spot.x}px ${spot.y}px, rgba(122,167,249,0.22), transparent 65%)`,
                    }}
                  />
                )}

                {/* Card Content */}
                <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2.5">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border backdrop-blur-md transition-all duration-300 ${
                          isAwake
                            ? 'bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border-white/35 text-white shadow-[0_6px_20px_-4px_rgba(11,99,229,0.75)]'
                            : 'bg-white/[0.1] border-white/22 text-white group-hover:border-[#7AA7F9]/60'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isAwake ? 'text-[#F26522]' : 'text-white/80'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleNextCard(e, idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.stopPropagation();
                        }
                      }}
                      aria-label={`Go to next card: ${TECH_CAPABILITIES[(idx + 1) % TECH_CAPABILITIES.length].title}`}
                      title={`Next: ${TECH_CAPABILITIES[(idx + 1) % TECH_CAPABILITIES.length].title}`}
                      className={`w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                        isAwake
                          ? 'bg-[#D94E04] hover:bg-[#F26522] border-[#F26522] text-white rotate-45'
                          : 'bg-white/[0.08] border-white/22 text-white/80 group-hover:bg-white/18 group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Bottom Heading & Woken Information Reveal */}
                  <div className="mt-4 flex flex-col justify-end">
                    <h3
                      className={`font-display font-bold tracking-[-0.02em] leading-snug transition-all duration-300 ${
                        isAwake
                          ? 'text-xl sm:text-[22px] text-white'
                          : hasActiveSibling
                            ? 'text-base text-white/90'
                            : 'text-lg sm:text-[19px] text-white'
                      }`}
                    >
                      {capability.title}
                    </h3>

                    <p
                      className={`mt-1 text-xs sm:text-[13px] leading-snug ${
                        isAwake ? 'text-[#7AA7F9] font-medium' : 'text-[#CBD5E1]'
                      }`}
                    >
                      {capability.subtitle}
                    </p>

                    <AnimatePresence initial={false}>
                      {isAwake && (
                        <motion.div
                          key={`${capability.id}-details`}
                          initial={{ opacity: 0, height: 0, y: 8 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: 4 }}
                          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2.5 lg:min-w-[440px]">
                            <p className="text-[13px] leading-[1.58] text-[#E2E8F0]">
                              {capability.description}
                            </p>

                            <ul className="mt-3 pt-3 border-t border-white/14 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                              {capability.focusAreas.map((focusItem) => (
                                <li
                                  key={focusItem}
                                  className="flex items-start gap-2 text-xs text-white/95 leading-snug"
                                >
                                  <Check
                                    className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{focusItem}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quiet Interactive Guidance Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>Hover over or tap any glass capability card to wake its full scope.</p>
        </div>
      </div>
    </section>
  );
}
