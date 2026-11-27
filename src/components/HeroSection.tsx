import { useState, type MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { HERO_CONTENT, HERO_IMAGES } from '../data/companyData';

interface HeroSectionProps {
  onExploreServices: () => void;
  onTalkToExperts: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  onExploreServices,
  onTalkToExperts,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 65, damping: 24, mass: 0.7 });
  const parallaxY = useSpring(mouseY, { stiffness: 65, damping: 24, mass: 0.7 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(-nx * 18);
    mouseY.set(-ny * 12);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#060D1D] text-white min-h-[100svh] flex items-center justify-center pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Full-Bleed Painterly Twilight Tech Horizon Canvas — Generous Bleed Eliminates Edge Seams */}
      <div className="absolute -inset-10 z-0 overflow-hidden" aria-hidden="true">
        {!imageFailed ? (
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            initial={{ scale: 1.04, opacity: 0.85 }}
            animate={{ scale: 1.01, opacity: 1 }}
            transition={{ duration: 1.0, ease: EASE_OUT_EXPO }}
            className="w-full h-full will-change-transform"
          >
            <img
              src={HERO_IMAGES.taslaHorizon}
              alt="Illuminated modern technology skyline at twilight with sweeping royal blue and golden horizon light"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-bottom"
            />
          </motion.div>
        ) : (
          <div className="w-full h-full bg-gradient-to-b from-[#060D1D] via-[#0B2252] to-[#D94E04]/55" />
        )}
      </div>

      {/* Measured Atmospheric Scrims & Seamless Bottom Blend Into Next Glass Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#060D1D]/52 via-[#060D1D]/22 to-[#060D1D]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[1] bg-gradient-to-b from-transparent to-[#060D1D]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 45%, rgba(6,13,29,0.42) 0%, rgba(6,13,29,0.08) 72%, transparent 100%)',
        }}
      />

      {/* Centered Editorial Hero Stage (Clean — Top Pill Removed) */}
      <div className="relative z-10 w-full max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 text-center flex flex-col items-center">
        {/* Monumental Centered Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="font-display font-bold text-white tracking-[-0.035em] leading-[1.05] text-balance drop-shadow-[0_6px_28px_rgba(4,9,20,0.55)]"
          style={{ fontSize: 'clamp(2.65rem, 5.8vw, 4.65rem)' }}
        >
          Engineering Intelligence.
          <br />
          Transforming Businesses.
        </motion.h1>

        {/* Clean Centered Lead Copy */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="mt-6 text-base sm:text-[18px] leading-[1.65] text-white/92 max-w-[54ch] drop-shadow-[0_2px_14px_rgba(4,9,20,0.55)]"
        >
          {HERO_CONTENT.lead}
        </motion.p>

        {/* Centered Frosted Glass + Crisp Solid White Pill CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT_EXPO }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <motion.button
            type="button"
            onClick={onTalkToExperts}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="group whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-full bg-white/14 hover:bg-white/24 backdrop-blur-xl border border-white/35 text-white text-[15px] font-medium px-7 py-3.5 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
          >
            <span>{HERO_CONTENT.secondaryCta}</span>
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
              aria-hidden="true"
            />
          </motion.button>

          <motion.button
            type="button"
            onClick={onExploreServices}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="whitespace-nowrap shrink-0 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-[15px] font-semibold px-7 py-3.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
          >
            {HERO_CONTENT.primaryCta}
          </motion.button>
        </motion.div>

        {/* Subtle Centered Bottom Statement */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="mt-8 text-xs sm:text-[13.5px] font-medium text-white/82 tracking-[0.01em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
        >
          {HERO_CONTENT.bottomNote}
        </motion.p>
      </div>
    </section>
  );
}
