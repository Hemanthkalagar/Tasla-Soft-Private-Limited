import { useMemo, useRef, useState } from 'react';
import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  MapPin,
  Smartphone,
} from 'lucide-react';
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from 'motion/react';
import { PORTFOLIO_IMAGES, TECH_ECOSYSTEM } from '../data/companyData';

const STACK_ICONS = [Layout, Code2, Smartphone, Cloud, Database, MapPin, Bot];

const STACK_BACKDROPS = [
  PORTFOLIO_IMAGES.digitalSolutions,
  PORTFOLIO_IMAGES.softwareEngineering,
  PORTFOLIO_IMAGES.portalsReservation,
  '/src/assets/images/hero_corporate_building_1795160955819.jpg',
  PORTFOLIO_IMAGES.businessManagement,
  '/src/assets/images/industry_gis_1795756950874.jpg',
  '/src/assets/images/principle_innovation_1795160950995.jpg',
];

const STACK_SUBTITLES = [
  'Modern reactive web interfaces & design systems',
  'Resilient enterprise APIs & server architecture',
  'Cross-platform native & hybrid mobile apps',
  'Scalable cloud infrastructure & DevOps delivery',
  'Structured relational engines & BI reporting',
  'Spatial mapping, digital twins & location engines',
  'Applied machine learning, LLMs & process RPA',
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

// Smooth continuous cylindrical rotation speed (degrees per second around 14-slot drum)
const DEG_PER_SECOND = 7.2;

function normalizeAngle(deg: number): number {
  let a = deg % 360;
  if (a > 180) a -= 360;
  if (a < -180) a += 360;
  return a;
}

export function EcosystemSection() {
  const baseTotal = TECH_ECOSYSTEM.length;

  // 14 slots around the 360° drum (2 seamless cycles of all 7 stacks) for tight, even card-to-card spacing across full screen width
  const drumSlots = useMemo(
    () =>
      [...TECH_ECOSYSTEM, ...TECH_ECOSYSTEM].map((group, slotIdx) => ({
        slotKey: `${group.category}-${slotIdx}`,
        baseIdx: slotIdx % baseTotal,
        group,
      })),
    [baseTotal],
  );

  const totalSlots = drumSlots.length;
  const stepDeg = 360 / totalSlots;

  const [rotationDeg, setRotationDeg] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const targetSnapRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;

    if (targetSnapRef.current !== null) {
      setRotationDeg((prev) => {
        const diff = normalizeAngle((targetSnapRef.current ?? 0) - prev);
        if (Math.abs(diff) < 0.2) {
          const finalVal = targetSnapRef.current ?? prev;
          targetSnapRef.current = null;
          return finalVal;
        }
        return prev + diff * Math.min(1, dt * 8);
      });
      return;
    }

    if (shouldReduceMotion || isPaused) return;
    setRotationDeg((prev) => (prev - DEG_PER_SECOND * dt) % 360);
  });

  // Identify whichever slot is closest to dead-center front (0 deg)
  let frontSlotIdx = 0;
  let smallestAbs = Infinity;
  for (let i = 0; i < totalSlots; i++) {
    const absA = Math.abs(normalizeAngle(i * stepDeg + rotationDeg));
    if (absA < smallestAbs) {
      smallestAbs = absA;
      frontSlotIdx = i;
    }
  }

  const activeBaseIdx = frontSlotIdx % baseTotal;
  const activeGroup = TECH_ECOSYSTEM[activeBaseIdx] ?? TECH_ECOSYSTEM[0];
  const activeSubtitle = STACK_SUBTITLES[activeBaseIdx] ?? '';

  const bringSlotToCenter = (slotIdx: number) => {
    targetSnapRef.current = -slotIdx * stepDeg;
  };

  return (
    <section
      id="ecosystem"
      className="relative bg-transparent border-b border-white/10 text-white py-14 lg:py-16 scroll-mt-24 overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[280px] rounded-full bg-[#0046B8]/22 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Compact Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="w-full flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-white/12"
        >
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7AA7F9]">
              <Cpu className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Technology Ecosystem</span>
            </p>
            <h2 className="mt-1 font-display text-2xl lg:text-[28px] font-bold text-white tracking-[-0.02em] leading-tight">
              The Technologies Behind Our Solutions
            </h2>
          </div>
          <p className="text-xs sm:text-[13px] text-[#CBD5E1] max-w-md leading-snug">
            Enterprise-ready stacks, cloud platforms, spatial engines, and AI frameworks continuously
            powering production delivery.
          </p>
        </motion.div>

        {/* Continuous Tight-Spaced 3D Cylindrical Curved Carousel */}
        <div
          className="mt-8 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Soft Outer Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-30 bg-gradient-to-r from-[#060D1D]/75 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-30 bg-gradient-to-l from-[#060D1D]/75 to-transparent"
          />

          <div
            className="relative h-[245px] sm:h-[268px] lg:h-[285px] w-full flex items-center justify-center overflow-hidden select-none"
            style={{ perspective: '1250px' }}
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {drumSlots.map(({ slotKey, baseIdx, group }, slotIdx) => {
                const Icon = STACK_ICONS[baseIdx] || Cpu;
                const backdrop = STACK_BACKDROPS[baseIdx] ?? PORTFOLIO_IMAGES.softwareEngineering;
                const angle = normalizeAngle(slotIdx * stepDeg + rotationDeg);
                const absAngle = Math.abs(angle);

                const isFrontHemisphere = absAngle < 86;
                const rad = (angle * Math.PI) / 180;

                // Tightly packed convex panoramic cylinder geometry (~20px card-to-card gap)
                const cylinderRadiusX = 835;
                const cylinderRadiusZ = 340;
                const translateX = Math.sin(rad) * cylinderRadiusX;
                const translateZ = (Math.cos(rad) - 1) * cylinderRadiusZ;
                const rotateY = angle * 0.92;
                const scale = 0.92 + 0.08 * Math.max(0, Math.cos(rad));
                const opacity = !isFrontHemisphere
                  ? 0
                  : Math.max(0, Math.min(1, 1 - Math.pow(absAngle / 85, 3.2)));
                const zIndex = Math.round(100 - absAngle);
                const isFocused = slotIdx === frontSlotIdx;

                return (
                  <div
                    key={slotKey}
                    role="button"
                    tabIndex={isFrontHemisphere && slotIdx < baseTotal ? 0 : -1}
                    onClick={() => bringSlotToCenter(slotIdx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        bringSlotToCenter(slotIdx);
                      }
                    }}
                    style={{
                      transform: `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                      opacity,
                      zIndex,
                      pointerEvents: isFrontHemisphere && opacity > 0.15 ? 'auto' : 'none',
                      backfaceVisibility: 'hidden',
                    }}
                    className={`group absolute w-[275px] sm:w-[330px] lg:w-[365px] h-[208px] sm:h-[224px] rounded-[22px] overflow-hidden cursor-pointer border transition-colors duration-200 will-change-transform ${
                      isFocused
                        ? 'border-white/45 shadow-[0_26px_60px_-14px_rgba(0,0,0,0.85),0_0_32px_-10px_rgba(122,167,249,0.5)]'
                        : 'border-white/18 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.75)] hover:border-white/38'
                    }`}
                  >
                    {/* Crisp Luminous Background Visual */}
                    <img
                      src={backdrop}
                      alt=""
                      aria-hidden="true"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center brightness-[1.15] opacity-60 group-hover:opacity-70 transition-opacity duration-300"
                    />

                    {/* Translucent Frosted Glass Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#071124]/76 via-[#0B162C]/70 to-[#0046B8]/35 backdrop-blur-[4px]"
                    />

                    {/* Specular Top Edge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    />

                    {/* Card Content */}
                    <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-9 h-9 rounded-xl bg-white/14 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#7AA7F9]" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                          0{baseIdx + 1} / 0{baseTotal}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-lg sm:text-[19px] font-bold text-white tracking-[-0.015em] leading-snug">
                          {group.category}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {group.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg bg-white/12 backdrop-blur-md border border-white/20 px-2.5 py-1 text-xs font-medium text-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Focused Center Caption Directly Underneath */}
          <div className="mt-2 flex flex-col items-center text-center min-h-[54px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGroup.category}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="flex flex-col items-center"
              >
                <p className="font-display text-lg sm:text-xl font-bold text-white tracking-[-0.015em]">
                  {activeGroup.category}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                  {activeSubtitle} ·{' '}
                  <span className="text-[#7AA7F9] font-medium">
                    {activeGroup.technologies.join(' · ')}
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
