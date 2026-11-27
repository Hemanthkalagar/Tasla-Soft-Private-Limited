import {
  Activity,
  ArrowRight,
  BarChart3,
  Boxes,
  MapPin,
  PackageCheck,
  Workflow,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PRODUCT_CATEGORIES } from '../data/companyData';

interface ProductsSectionProps {
  onExploreProducts: () => void;
}

const PRODUCT_ICONS = [Boxes, Activity, MapPin, BarChart3, Workflow];
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ProductsSection({ onExploreProducts }: ProductsSectionProps) {
  return (
    <section
      id="products"
      className="relative bg-transparent border-b border-white/10 text-white py-20 lg:py-24 scroll-mt-24 overflow-hidden"
    >
      {/* Ambient Light Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-[18%] w-[440px] h-[440px] rounded-full bg-[#0046B8]/22 blur-[130px]" />
        <div className="absolute bottom-[-100px] right-[14%] w-[400px] h-[400px] rounded-full bg-[#D94E04]/18 blur-[125px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
              <PackageCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Products &amp; Digital Platforms</span>
            </p>
            <h2 className="mt-3 font-display text-3xl lg:text-[36px] font-bold text-white tracking-[-0.02em] leading-[1.18] text-balance">
              Building Digital Products for Business Needs
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-[#CBD5E1]">
              Alongside client-specific services, Tasla Soft develops scalable digital platforms
              and technology products engineered to address common business and industry
              requirements.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreProducts}
            className="group whitespace-nowrap shrink-0 self-start lg:self-auto inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-sm font-semibold px-5 py-2.5 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.45)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
          >
            <span>Explore Our Products</span>
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
              aria-hidden="true"
            />
          </button>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-5">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const Icon = PRODUCT_ICONS[idx] || Boxes;
            return (
              <motion.div
                key={category.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -3 }}
                className="group h-full rounded-2xl bg-white/[0.05] hover:bg-white/[0.085] backdrop-blur-xl border border-white/14 hover:border-[#7AA7F9]/55 p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_34px_-16px_rgba(0,0,0,0.6)] transition-[background-color,border-color,box-shadow] duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/16 text-[#7AA7F9] group-hover:bg-gradient-to-br group-hover:from-[#0046B8] group-hover:to-[#0B63E5] group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                      {category.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white leading-snug">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.68] text-[#CBD5E1]">
                    {category.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

          {/* Frosted Glass Product Readiness Briefing Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -3 }}
            className="h-full rounded-2xl bg-gradient-to-br from-[#0046B8]/35 via-white/[0.07] to-[#D94E04]/25 backdrop-blur-2xl border border-[#7AA7F9]/40 p-6 sm:p-7 flex flex-col justify-between shadow-[0_18px_44px_-16px_rgba(0,70,184,0.45)]"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#7AA7F9]">
                Platform Demonstrations
              </p>
              <h3 className="mt-2.5 font-display text-lg font-bold text-white leading-snug">
                Verified Deployments &amp; Custom Platform Roadmaps
              </h3>
              <p className="mt-2.5 text-sm leading-[1.65] text-[#E2E8F0]">
                Individual product releases, architecture briefs, and module configurations are
                shared directly during solution briefings aligned with your environment.
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/15">
              <button
                type="button"
                onClick={onExploreProducts}
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F26522] hover:text-white transition-colors cursor-pointer"
              >
                <span>Request a Product Briefing</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
