import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Compass,
  Pause,
  PenTool,
  Play,
  RefreshCw,
  Rocket,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DELIVERY_PHASES } from '../data/companyData';

const PHASE_ICONS = [Search, PenTool, Code2, Rocket, RefreshCw];

const PHASE_OUTPUTS = [
  ['Stakeholder Workshops', 'Operational Audit', 'Technical Scope Map'],
  ['System Architecture', 'Cloud & Data Blueprint', 'UX Flow Specification'],
  ['Iterative Engineering', 'API Integration', 'Security & QA Testing'],
  ['Production Release', 'Cloud Rollout & DevOps', 'Team Enablement'],
  ['Performance Telemetry', 'Continuous Refinements', 'Long-Term Evolution'],
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

// Clean percentage-based orbital geometry (centered strictly at 50%, 50%)
const ORBIT_RADIUS_PCT = 37;

function nodePosition(idx: number, total: number) {
  const angleDeg = -90 + (idx * 360) / total;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${50 + ORBIT_RADIUS_PCT * Math.cos(rad)}%`,
    top: `${50 + ORBIT_RADIUS_PCT * Math.sin(rad)}%`,
    angleDeg,
  };
}

export function ApproachSection() {
  const total = DELIVERY_PHASES.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !isPlaying || isPausedByHover) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByHover, shouldReduceMotion, total]);

  const activePhase = DELIVERY_PHASES[activeIndex] ?? DELIVERY_PHASES[0];
  const ActiveIcon = PHASE_ICONS[activeIndex] || Search;
  const outputs = PHASE_OUTPUTS[activeIndex] ?? PHASE_OUTPUTS[0];
  const nextIndex = (activeIndex + 1) % total;
  const sweepDeg = activeIndex * (360 / total);

  return (
    <section
      id="approach"
      className="relative bg-transparent border-b border-white/10 text-white py-16 lg:py-20 scroll-mt-24 overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Clean Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Our Approach</span>
            </p>
            <h2 className="mt-2.5 font-display text-3xl lg:text-[36px] font-bold text-white tracking-[-0.02em] leading-[1.18] text-balance">
              From Business Challenges to Digital Solutions
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#CBD5E1]">
              A seamless five-stage continuous cycle—hover or tap any glowing phase orb to explore
              how each delivery stage flows into the next.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] backdrop-blur-xl border border-white/18 px-4 py-2 text-xs font-medium text-white transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 text-[#F26522]" aria-hidden="true" />
                <span>Pause Loop</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#7AA7F9]" aria-hidden="true" />
                <span>Play Loop</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Clean, Creative Sculptural Luminous Orbit Loop + Airy Spotlight Card */}
        <div
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
        >
          {/* Left: Clean Sculptural Luminous Frosted Glass Orbit Ring */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[430px] aspect-square">
              {/* Soft Ambient Aura Glow Behind Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[14%] rounded-full bg-gradient-to-tr from-[#0046B8]/30 via-[#0B63E5]/15 to-[#F26522]/25 blur-[42px]"
              />

              {/* Sleek Luminous Conic Sweep Ring (Smoothly Rotates to Active Phase) */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: sweepDeg }}
                transition={{ type: 'spring', stiffness: 90, damping: 18 }}
                className="pointer-events-none absolute inset-[12.5%] rounded-full p-[2.5px]"
                style={{
                  background:
                    'conic-gradient(from -36deg, #F26522 0deg, #7AA7F9 72deg, rgba(255,255,255,0.12) 110deg, rgba(255,255,255,0.08) 330deg, #F26522 360deg)',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#060D1D]/70 backdrop-blur-md" />
              </motion.div>

              {/* Inner Subtle Glass Ring Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[25%] rounded-full border border-white/10"
              />

              {/* Strictly Centered Interactive Core Medallion (Impossible to Drift!) */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-20">
                <button
                  type="button"
                  onClick={() => setActiveIndex(nextIndex)}
                  aria-label={`Next phase: ${DELIVERY_PHASES[nextIndex].title}`}
                  className="pointer-events-auto group w-[144px] h-[144px] sm:w-[158px] sm:h-[158px] rounded-full bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-2xl border border-white/24 hover:border-[#7AA7F9]/75 shadow-[0_0_50px_-8px_rgba(0,70,184,0.7),inset_0_1px_0_rgba(255,255,255,0.35)] flex flex-col items-center justify-center text-center px-3 transition-all duration-200 hover:scale-[1.04] active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePhase.number}
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.88 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="flex flex-col items-center"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border border-white/35 flex items-center justify-center text-white shadow-lg">
                        <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span className="mt-2 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-[#F26522] tabular-nums">
                        Stage {activePhase.number}
                      </span>
                      <span className="mt-0.5 font-display text-base font-bold text-white leading-tight">
                        {activePhase.title}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </button>
              </div>

              {/* 5 Clean Circular Frosted Glass Orbital Phase Orbs */}
              {DELIVERY_PHASES.map((phase, idx) => {
                const pos = nodePosition(idx, total);
                const Icon = PHASE_ICONS[idx] || Search;
                const isActive = idx === activeIndex;

                return (
                  <div
                    key={phase.number}
                    style={{ left: pos.left, top: pos.top }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                      isActive ? 'z-30' : 'z-20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      aria-pressed={isActive}
                      className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-none"
                    >
                      {/* Pulsing Halo When Active */}
                      {isActive && (
                        <motion.span
                          layoutId="approach-orb-halo"
                          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-br from-[#0B63E5]/45 to-[#F26522]/45 blur-md"
                        />
                      )}

                      {/* Circular Frosted Glass Orb */}
                      <span
                        className={`relative w-14 h-14 sm:w-[62px] sm:h-[62px] rounded-full backdrop-blur-2xl border flex flex-col items-center justify-center transition-all duration-250 ${
                          isActive
                            ? 'bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border-[#F26522] text-white scale-110 shadow-[0_12px_28px_-6px_rgba(11,99,229,0.8)]'
                            : 'bg-[#09142B]/82 border-white/22 text-white/85 group-hover:border-[#7AA7F9]/70 group-hover:scale-105 group-hover:bg-white/[0.14]'
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${
                            isActive ? 'text-white' : 'text-[#7AA7F9]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="mt-0.5 font-mono text-[9px] font-semibold opacity-90 tabular-nums">
                          {phase.number}
                        </span>
                      </span>

                      {/* Crisp Pill Label Directly Beneath Orb */}
                      <span
                        className={`mt-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-xl border transition-all duration-200 ${
                          isActive
                            ? 'bg-white text-[#0B162C] border-white shadow-sm'
                            : 'bg-[#071124]/80 text-[#CBD5E1] border-white/14 group-hover:text-white'
                        }`}
                      >
                        {phase.title}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Clean, Uncluttered Frosted Glass Spotlight Card */}
          <div className="lg:col-span-6 space-y-4">
            {/* Simple Horizontal Glass Stage Pills — Even Full-Width Fit */}
            <div
              role="tablist"
              aria-label="Delivery stages"
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-1.5"
            >
              {DELIVERY_PHASES.map((phase, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={phase.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`shrink-0 sm:flex-1 text-center whitespace-nowrap px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0B162C] font-semibold shadow-sm'
                        : 'text-white/75 hover:text-white hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1 opacity-75">{phase.number}</span>
                    <span>{phase.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Clean Active Stage Frosted Glass Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                className="min-h-[308px] flex flex-col justify-between rounded-3xl bg-white/[0.055] backdrop-blur-2xl border border-white/16 p-7 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
              >
                <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border border-white/30 text-white flex items-center justify-center shrink-0 shadow-lg">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                      Phase {activePhase.number} of 0{total}
                    </p>
                    <h3 className="font-display text-2xl sm:text-[26px] font-bold text-white leading-tight">
                      {activePhase.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-base leading-[1.72] text-[#E2E8F0]">
                  {activePhase.description}
                </p>

                {/* Simple Airy Deliverable Pills */}
                <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap gap-2">
                  {outputs.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/[0.06] border border-white/14 px-3.5 py-1.5 text-xs font-medium text-white/95"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                </div>

                {/* Clean Loop Continuation Action */}
                <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#94A3B8]">
                    Flows directly into{' '}
                    <strong className="text-white font-medium">
                      {DELIVERY_PHASES[nextIndex].number} {DELIVERY_PHASES[nextIndex].title}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(nextIndex)}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white hover:text-[#0B162C] border border-white/18 px-4 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>Next: {DELIVERY_PHASES[nextIndex].title}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
