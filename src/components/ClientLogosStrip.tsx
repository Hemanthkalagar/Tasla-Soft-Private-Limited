import { useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import { CLIENT_PORTFOLIO } from '../data/companyData';

const FULL_CYCLE_MS = 30000;

interface ClientLogosStripProps {
  embedded?: boolean;
}

export function ClientLogosStrip({ embedded = false }: ClientLogosStripProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const trackPercent = useMotionValue(0);
  const trackX = useTransform(trackPercent, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || isPaused) return;
    const step = (delta / FULL_CYCLE_MS) * 50;
    let next = trackPercent.get() - step;
    if (next <= -50) {
      next += 50;
    }
    trackPercent.set(next);
  });

  const repeatedLogos = [...CLIENT_PORTFOLIO, ...CLIENT_PORTFOLIO];

  return (
    <div
      id="client-logos"
      role="region"
      aria-label="Client Logos"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={
        embedded
          ? 'relative w-full rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/12 py-2 sm:py-2.5 overflow-hidden scroll-mt-24'
          : 'relative bg-white/[0.025] backdrop-blur-md border-b border-white/10 py-7 sm:py-8 overflow-hidden scroll-mt-24'
      }
    >
      {/* Frosted Edge Vignettes */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 z-10 bg-gradient-to-r ${
          embedded ? 'w-6 sm:w-10 from-[#071022]/60 to-transparent' : 'w-16 sm:w-28 from-[#060D1D]/85 to-transparent'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 z-10 bg-gradient-to-l ${
          embedded ? 'w-6 sm:w-10 from-[#071022]/60 to-transparent' : 'w-16 sm:w-28 from-[#060D1D]/85 to-transparent'
        }`}
      />

      <div className="overflow-hidden">
        <motion.div
          style={{ x: trackX }}
          className="flex items-center w-max will-change-transform"
        >
          {repeatedLogos.map((client, idx) => {
            const isPrimary = idx < CLIENT_PORTFOLIO.length;
            const failed = Boolean(failedIds[client.id]);
            return (
              <div
                key={`${client.id}-${idx}`}
                aria-hidden={!isPrimary}
                className={
                  embedded
                    ? 'shrink-0 mr-3.5 sm:mr-4 rounded-xl bg-white/[0.07] backdrop-blur-xl border border-white/14 p-1.5 hover:border-[#7AA7F9]/55 transition-colors duration-200'
                    : 'shrink-0 mr-4 sm:mr-5 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/14 p-2 hover:border-[#7AA7F9]/55 transition-colors duration-200'
                }
              >
                <div
                  className={
                    embedded
                      ? 'w-[168px] sm:w-[196px] h-[64px] sm:h-[74px] rounded-lg bg-white flex items-center justify-center px-1.5 py-1 overflow-hidden'
                      : 'w-[184px] sm:w-[216px] h-[76px] sm:h-[86px] rounded-xl bg-white flex items-center justify-center px-2 py-1.5 overflow-hidden'
                  }
                >
                  {!failed ? (
                    <img
                      src={client.imageUrl}
                      alt={isPrimary ? client.clientName : ''}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [client.id]: true }))
                      }
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-sm font-bold text-[#0B162C] text-center truncate">
                      {client.clientName}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
