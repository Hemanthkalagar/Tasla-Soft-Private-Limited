import {
  Compass,
  Handshake,
  Layers,
  Lightbulb,
  Scaling,
  Target,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS } from '../data/companyData';

const WHY_ICONS = [Target, Layers, Scaling, Handshake, Lightbulb];
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function WhyTaslaSection() {
  return (
    <section
      id="why-tasla"
      className="relative bg-transparent border-b border-white/10 text-white py-20 lg:py-24 scroll-mt-24 overflow-hidden"
    >
      {/* Ambient Light Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 right-[15%] w-[420px] h-[420px] rounded-full bg-[#0046B8]/22 blur-[130px]" />
        <div className="absolute bottom-[-80px] left-[12%] w-[380px] h-[380px] rounded-full bg-[#D94E04]/16 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="max-w-2xl"
        >
          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Why Choose Tasla Soft?</span>
          </p>
          <h2 className="mt-3 font-display text-3xl lg:text-[36px] font-bold text-white tracking-[-0.02em] leading-[1.18] text-balance">
            Your Technology Partner for Business Transformation
          </h2>
          <p className="mt-4 text-base leading-[1.68] text-[#CBD5E1]">
            Built around direct collaboration, unified engineering practices, and practical
            execution that evolves alongside your organisation.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 auto-rows-fr gap-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[idx] || Target;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -3 }}
                className="group h-full md:last:col-span-2 lg:last:col-span-1 rounded-2xl bg-white/[0.05] hover:bg-white/[0.085] backdrop-blur-xl border border-white/14 hover:border-[#7AA7F9]/55 p-6 flex flex-col justify-between shadow-[0_14px_34px_-16px_rgba(0,0,0,0.6)] transition-[background-color,border-color,box-shadow] duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/15 text-[#7AA7F9] group-hover:bg-gradient-to-br group-hover:from-[#0046B8] group-hover:to-[#0B63E5] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[17px] font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#CBD5E1]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
