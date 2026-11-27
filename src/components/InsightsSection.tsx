import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Cloud,
  Cpu,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INSIGHT_CATEGORIES } from '../data/companyData';

interface InsightsSectionProps {
  onExploreInsights: (topic?: string) => void;
}

const INSIGHT_ICONS = [Cpu, Bot, Cloud, TrendingUp, Workflow];
const INSIGHT_TOPICS_DETAIL = [
  'Architecture patterns, enterprise modernization playbooks, and scalable engineering guidance.',
  'Practical AI deployment frameworks, LLM data preparation, and production automation insights.',
  'Cloud migration blueprints across Azure and AWS, DevOps resilience, and zero-trust readiness.',
  'Cross-industry technology benchmarks across healthcare, fintech, logistics, and public platforms.',
  'Process optimization methodologies uniting intelligent workflows with structured operations.',
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function InsightsSection({ onExploreInsights }: InsightsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeInsight = INSIGHT_CATEGORIES[activeIndex] ?? INSIGHT_CATEGORIES[0];
  const ActiveIcon = INSIGHT_ICONS[activeIndex] || BookOpen;

  return (
    <section
      id="insights"
      className="relative bg-transparent border-b border-white/10 text-white py-20 lg:py-24 scroll-mt-24 overflow-hidden"
    >
      {/* Ambient Light Depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 right-[14%] w-[420px] h-[420px] rounded-full bg-[#0046B8]/24 blur-[130px]" />
        <div className="absolute bottom-[-90px] left-[8%] w-[380px] h-[380px] rounded-full bg-[#D94E04]/18 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Insights &amp; Resources</span>
            </p>
            <h2 className="mt-3 font-display text-3xl lg:text-[36px] font-bold text-white tracking-[-0.02em] leading-[1.18] text-balance">
              Ideas, Insights &amp; Industry Perspectives
            </h2>
            <p className="mt-3.5 text-base leading-[1.68] text-[#CBD5E1]">
              Explore articles, technology perspectives and industry insights covering digital
              transformation, AI, cloud engineering, automation and enterprise solutions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onExploreInsights()}
            className="group whitespace-nowrap shrink-0 self-start lg:self-auto inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-sm font-semibold px-5 py-2.5 shadow-[0_6px_20px_-6px_rgba(0,0,0,0.4)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
          >
            <span>Explore Insights</span>
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150"
              aria-hidden="true"
            />
          </button>
        </motion.div>

        {/* Proper Interactive Glassmorphism Insights Explorer (Cycle Animation Removed) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Glass Topic Cards Rail */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {INSIGHT_CATEGORIES.map((insight, idx) => {
              const Icon = INSIGHT_ICONS[idx] || BookOpen;
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={insight.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group flex-1 w-full rounded-2xl p-4 sm:p-5 border backdrop-blur-xl flex items-center justify-between gap-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                    isSelected
                      ? 'bg-white/[0.11] border-[#7AA7F9]/60 shadow-[0_14px_34px_-12px_rgba(0,70,184,0.5)] translate-x-1'
                      : 'bg-white/[0.04] border-white/12 hover:bg-white/[0.07] hover:border-white/24'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border-white/30 text-white'
                          : 'bg-white/[0.06] border-white/14 text-[#7AA7F9]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          isSelected ? 'text-[#F26522]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {insight.number}
                      </span>
                      <h3 className="font-display text-sm sm:text-[15px] font-bold text-white truncate">
                        {insight.title}
                      </h3>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-[#F26522] translate-x-0.5 -translate-y-0.5'
                        : 'text-white/40 group-hover:text-white/80'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Frosted Glass Perspective Spotlight */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeInsight.number}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="relative w-full rounded-2xl bg-white/[0.06] backdrop-blur-2xl border border-white/18 p-7 sm:p-9 flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-[#0B63E5]/35 via-[#F26522]/20 to-transparent blur-3xl"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border border-white/30 text-white flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(11,99,229,0.65)]">
                      <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                      Perspective {activeInsight.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white leading-[1.2] tracking-[-0.02em]">
                    {activeInsight.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.72] text-[#E2E8F0]">
                    {activeInsight.description}
                  </p>

                  <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#94A3B8]">
                    {INSIGHT_TOPICS_DETAIL[activeIndex]}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#94A3B8]">
                    Direct briefing curated by Tasla Soft practice leads
                  </p>
                  <button
                    type="button"
                    onClick={() => onExploreInsights(activeInsight.title)}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#D94E04] hover:bg-[#BF4303] text-white text-sm font-medium px-5 py-2.5 shadow-[0_6px_20px_-4px_rgba(217,78,4,0.55)] transition-colors cursor-pointer"
                  >
                    <span>Request Brief on {activeInsight.title}</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
