import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Cpu,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_VALUES, COMPANY_INFO } from '../data/companyData';

interface AboutSectionProps {
  onDiscoverClick: () => void;
}

const VALUE_ICONS = [Award, Lightbulb, ShieldCheck, Cpu, Sparkles];
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const ABOUT_HIGHLIGHTS = [
  'Software & Cloud',
  'GIS & Geospatial',
  'AI & Data Intelligence',
  'BPO Operations',
] as const;

export function AboutSection({ onDiscoverClick }: AboutSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activePrinciple = BRAND_VALUES[activeIdx] ?? BRAND_VALUES[0];
  const ActiveIcon = VALUE_ICONS[activeIdx] || Award;
  const imgFailed = Boolean(failedImages[activePrinciple.title]);

  return (
    <section
      id="about"
      className="relative bg-transparent text-white border-b border-white/10 py-12 lg:py-14 scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Ambient Light Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-[12%] w-[360px] h-[360px] rounded-full bg-[#0046B8]/22 blur-[110px]" />
        <div className="absolute -bottom-24 left-[8%] w-[300px] h-[300px] rounded-full bg-[#D94E04]/16 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="rounded-3xl bg-white/[0.045] backdrop-blur-2xl border border-white/14 p-6 sm:p-8 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.65)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
            {/* Left Compact Narrative */}
            <div className="lg:col-span-4 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#7AA7F9]">
                <span className="w-5 h-[2px] bg-[#F26522] shrink-0" aria-hidden="true" />
                <span>Our Core Principles</span>
              </div>

              <h2 className="mt-2.5 font-display text-2xl sm:text-[28px] xl:text-[30px] font-bold text-white tracking-[-0.025em] leading-[1.16] text-balance">
                Empowering Business Through{' '}
                <span className="italic text-[#F26522]">Technology</span>
              </h2>

              <p className="mt-3 text-sm leading-[1.65] text-[#CBD5E1]">
                Building practical technology solutions through software engineering, geospatial
                intelligence, AI, cloud architecture and digital innovation.
              </p>

              {/* Compact Inline Highlight Strip */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-white/12 px-2.5 py-1 text-[11.5px] font-medium text-white/90"
                  >
                    <Check className="w-3 h-3 text-[#F26522] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              <div className="mt-5">
                <button
                  type="button"
                  onClick={onDiscoverClick}
                  className="group whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-xs sm:text-sm font-semibold px-4.5 py-2 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.45)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
                >
                  <span>Discover Tasla Soft</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Right Sleek Interactive Glass Principle Switcher */}
            <div className="lg:col-span-8 flex flex-col gap-3 min-w-0">
              {/* Full-Fit Glass Principle Pills — All 5 Titles Clearly Visible With Zero Clipping */}
              <div
                role="tablist"
                aria-label="Core company principles"
                className="flex flex-wrap xl:flex-nowrap items-center justify-between gap-1 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-1.5"
              >
                {BRAND_VALUES.map((val, idx) => {
                  const Icon = VALUE_ICONS[idx] || Award;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={val.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`flex-auto whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] xl:text-[11.5px] font-medium transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B162C] font-semibold shadow-sm'
                          : 'text-white/80 hover:text-white hover:bg-white/[0.08]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#0046B8]' : 'text-[#7AA7F9]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{val.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Active Principle Glass Preview Card */}
              <div className="relative flex-1 rounded-2xl bg-white/[0.05] border border-white/14 overflow-hidden min-h-[188px] flex items-stretch">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePrinciple.title}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    className="grid grid-cols-1 sm:grid-cols-12 w-full items-stretch"
                  >
                    {/* Crisp Compact Thumbnail */}
                    <div className="sm:col-span-5 relative min-h-[136px] bg-[#0B162C] overflow-hidden">
                      {!imgFailed ? (
                        <img
                          src={activePrinciple.imageUrl}
                          alt={`${activePrinciple.title} — ${COMPANY_INFO.shortName}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [activePrinciple.title]: true,
                            }))
                          }
                          className="w-full h-full object-cover object-center brightness-110"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0046B8]/40 to-[#0B162C] flex items-center justify-center">
                          <ActiveIcon className="w-7 h-7 text-[#7AA7F9]" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0B162C]/45"
                      />
                    </div>

                    {/* Concise Principle Matter */}
                    <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7AA7F9]">
                          <ActiveIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Card 0{activeIdx + 1} · Core Principle</span>
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                          0{activeIdx + 1} / 0{BRAND_VALUES.length}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg font-bold text-white tracking-[-0.015em]">
                        {activePrinciple.title}
                      </h3>

                      <p className="mt-1.5 text-[13.5px] leading-[1.62] text-[#CBD5E1]">
                        {activePrinciple.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
