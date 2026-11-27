import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckSquare,
  Copy,
  Image as ImageIcon,
  Layers,
  Palette,
  Type,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  APPROVAL_ROADMAP,
  BRAND_ASSETS,
  COMPANY_INFO,
  OFFICIAL_COLOR_SWATCHES,
  type ColorSwatch,
} from '../data/companyData';

interface DesignSystemViewProps {
  onBackToHomepage: () => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function DesignSystemView({ onBackToHomepage }: DesignSystemViewProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1800);
    } catch {
      setCopiedHex(hex);
    }
  };

  const primarySwatches = OFFICIAL_COLOR_SWATCHES.filter((s) => s.category === 'primary');
  const secondarySwatches = OFFICIAL_COLOR_SWATCHES.filter((s) => s.category === 'secondary');
  const tertiarySwatches = OFFICIAL_COLOR_SWATCHES.filter((s) => s.category === 'tertiary');
  const neutralSwatches = OFFICIAL_COLOR_SWATCHES.filter((s) => s.category === 'neutral');

  const renderSwatchCard = (swatch: ColorSwatch, idx: number) => {
    const isCopied = copiedHex === swatch.hex;
    return (
      <motion.div
        key={swatch.hex}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
        whileHover={{ y: -2 }}
        className="bg-white border border-[#D5DFEE] rounded-lg overflow-hidden flex flex-col justify-between shadow-[0_2px_8px_-3px_rgba(0,70,184,0.07),0_1px_2px_0_rgba(11,22,44,0.04)] hover:border-[#0046B8]/45 transition-[border-color,box-shadow] duration-200"
      >
        <div
          className={`h-24 px-5 py-4 flex items-end justify-between border-b border-[#E2E8F0] ${
            swatch.textLight ? 'text-white' : 'text-[#0B162C]'
          }`}
          style={{ backgroundColor: swatch.hex }}
        >
          <span className="font-mono text-sm font-medium tracking-tight">{swatch.hex}</span>
          <button
            type="button"
            onClick={() => handleCopyHex(swatch.hex)}
            aria-label={`Copy ${swatch.name} hex code ${swatch.hex}`}
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded transition-colors cursor-pointer ${
              swatch.textLight
                ? 'bg-black/20 hover:bg-black/35 text-white'
                : 'bg-[#0B162C]/8 hover:bg-[#0B162C]/15 text-[#0B162C]'
            }`}
          >
            {isCopied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <p className="font-display text-base font-bold text-[#0B162C]">{swatch.name}</p>
            <p className="text-xs font-medium text-[#0046B8] mt-0.5">{swatch.role}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">{swatch.usage}</p>
          </div>
          <p className="mt-4 pt-3 border-t border-[#E2E8F0] text-xs font-mono text-[#64748B]">
            {swatch.contrastNote}
          </p>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="bg-white overflow-hidden">
      {/* Specification Header */}
      <section className="bg-[#F6F8FB] border-b border-[#E2E8F0] pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <button
            type="button"
            onClick={onBackToHomepage}
            className="whitespace-nowrap inline-flex items-center gap-2 text-sm font-medium text-[#0046B8] hover:text-[#003791] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Homepage Preview</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="mt-6 max-w-3xl"
          >
            <p className="text-sm font-medium text-[#0046B8]">
              {COMPANY_INFO.legalName} · Website Brand Standards
            </p>
            <h1
              className="mt-3 font-display font-bold text-[#0B162C] tracking-[-0.025em] leading-[1.14] text-balance"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)' }}
            >
              Finalised Colour Palette &amp; Corporate Design System
            </h1>
            <p className="mt-4 text-base leading-[1.68] text-[#475569]">
              Derived directly from the official Tasla Soft horizontal logo and emblem favicon to
              establish consistent international corporate standards prior to multi-page rollout.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section 1: Official Logo & Favicon Identity */}
      <section className="py-16 border-b border-[#D5DFEE]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-2xl"
          >
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0046B8]">
              <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>01. Brand Assets</span>
            </p>
            <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#0B162C]">
              Primary Logo &amp; Favicon Application
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="lg:col-span-8 bg-white border border-[#D5DFEE] border-t-2 border-t-[#0046B8] rounded-lg p-8 flex flex-col justify-between shadow-[0_2px_10px_-3px_rgba(0,70,184,0.07)]"
            >
              <div className="bg-white border border-[#E2E8F0] rounded-md p-8 flex items-center justify-center min-h-[168px]">
                <img
                  src={BRAND_ASSETS.logoHorizontal}
                  alt="Tasla Soft Official Horizontal Logo"
                  referrerPolicy="no-referrer"
                  className="max-h-24 w-auto object-contain"
                />
              </div>
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-[#0B162C]">Official Horizontal Wordmark</span>
                <span className="text-[#475569]">
                  Primary navigation bar and framed footer lockup on crisp white canvas
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-4 bg-white border border-[#D5DFEE] border-t-2 border-t-[#0046B8] rounded-lg p-8 flex flex-col justify-between shadow-[0_2px_10px_-3px_rgba(0,70,184,0.07)]"
            >
              <div className="bg-[#F6F8FB] border border-[#E2E8F0] rounded-md p-8 flex items-center justify-center min-h-[168px]">
                <div className="w-24 h-24 bg-white border border-[#D5DFEE] rounded-lg p-3 flex items-center justify-center shadow-[0_2px_6px_rgba(11,22,44,0.05)]">
                  <img
                    src={BRAND_ASSETS.faviconEmblem}
                    alt="Tasla Soft Official Favicon Emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
              <div className="mt-6 text-sm">
                <p className="font-semibold text-[#0B162C]">Official Emblem &amp; Favicon</p>
                <p className="text-[#475569] mt-0.5">
                  Browser favicon, mobile touch icon, and compact architectural identity cards
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Finalised Colour Palette */}
      <section className="py-16 bg-[#F6F8FB] border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-2xl"
          >
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0046B8]">
              <Palette className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>02. Colour System</span>
            </p>
            <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#0B162C]">
              Official Brand &amp; Supporting Neutral Palette
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Royal Blue serves as the dominant brand anchor, Tasla Orange directs attention to
              primary actions, and Crimson Red is restricted to sparing high-priority accents and
              validation cues. Click any hex token to copy.
            </p>
          </motion.div>

          {/* Visual 60-30-10 Allocation Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="bg-white border border-[#D5DFEE] rounded-lg p-6 sm:p-7 shadow-[0_2px_8px_-3px_rgba(0,70,184,0.07)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-base font-bold text-[#0B162C]">
                Visual Colour Distribution Discipline
              </h3>
              <span className="text-xs text-[#64748B]">
                No simultaneous overuse of all three bright hues
              </span>
            </div>
            <div className="h-4 w-full rounded overflow-hidden flex border border-[#E2E8F0]">
              <div className="w-[60%] bg-white border-r border-[#E2E8F0]" title="60% White & Cool Light Grey Canvas" />
              <div className="w-[24%] bg-[#0046B8]" title="24% Royal Blue & Dark Navy Hierarchy" />
              <div className="w-[10%] bg-[#0B162C]" title="10% Dark Navy Text & Footer" />
              <div className="w-[5%] bg-[#D94E04]" title="5% Brand Orange Primary CTAs" />
              <div className="w-[1%] bg-[#C81E1E]" title="1% Sparing Crimson Red Accents" />
            </div>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#475569]">
              <div>
                <span className="font-semibold text-[#0B162C] tabular-nums">60%</span> Neutral
                Canvas (White / Light Grey)
              </div>
              <div>
                <span className="font-semibold text-[#0046B8] tabular-nums">24%</span> Royal Blue
                Dominant Brand
              </div>
              <div>
                <span className="font-semibold text-[#0B162C] tabular-nums">10%</span> Dark Navy
                Ink &amp; Surfaces
              </div>
              <div>
                <span className="font-semibold text-[#D94E04] tabular-nums">5%</span> Orange CTAs ·{' '}
                <span className="font-semibold text-[#C81E1E] tabular-nums">1%</span> Red Sparing
              </div>
            </div>
          </motion.div>

          {/* Primary Brand Colours */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B162C] mb-4">
              Primary Brand — Royal &amp; Electric Blue (Dominant)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {primarySwatches.map(renderSwatchCard)}
            </div>
          </div>

          {/* Secondary & Tertiary Accents */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {secondarySwatches.map((s, i) => renderSwatchCard(s, i))}
            {tertiarySwatches.map((s, i) => renderSwatchCard(s, i + secondarySwatches.length))}
          </div>

          {/* Supporting Neutrals */}
          <div>
            <h3 className="font-display text-lg font-bold text-[#0B162C] mb-4">
              Supporting Neutral Surfaces &amp; Ink
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {neutralSwatches.map(renderSwatchCard)}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Typography & UI Component Standards */}
      <section className="py-16 border-b border-[#E2E8F0]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Typography Scale */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0046B8]">
                <Type className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>03. Typography</span>
              </p>
              <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#0B162C]">
                Type Hierarchy &amp; Readability
              </h2>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                Paired geometric corporate headings (<strong className="text-[#0B162C]">Plus Jakarta Sans</strong>) with high-legibility editorial body copy (<strong className="text-[#0B162C]">Public Sans</strong>) and tabular numerals for technical precision.
              </p>

              <div className="mt-7 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                <div className="py-5">
                  <p className="text-xs font-mono text-[#64748B]">
                    Display H1 · Plus Jakarta Sans · Bold 700 · 36px–56px
                  </p>
                  <p className="mt-2 font-display text-3xl font-bold text-[#0B162C] tracking-[-0.025em]">
                    Enterprise software built for operational clarity
                  </p>
                </div>
                <div className="py-5">
                  <p className="text-xs font-mono text-[#64748B]">
                    Section H2 · Plus Jakarta Sans · Bold 700 · 30px–34px
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-[#0046B8] tracking-[-0.02em]">
                    Software solutions across international markets
                  </p>
                </div>
                <div className="py-5">
                  <p className="text-xs font-mono text-[#64748B]">
                    Body Copy · Public Sans · Regular 400 · 16px / 1.65 line-height
                  </p>
                  <p className="mt-2 text-base leading-[1.65] text-[#475569]">
                    Clean, well-structured prose prioritised for rapid scanning by executives and
                    technical decision-makers across India, the United States, and international
                    markets.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Interactive UI Specimens */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0046B8]">
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>04. Component Grammar</span>
              </p>
              <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#0B162C]">
                Action &amp; State Standards
              </h2>

              <div className="mt-7 bg-[#F6F8FB] border border-[#D5DFEE] border-t-2 border-t-[#0046B8] rounded-lg p-6 space-y-6 shadow-[0_2px_10px_-3px_rgba(0,70,184,0.07)]">
                <div>
                  <p className="text-xs font-semibold text-[#64748B] mb-3">Button Hierarchy</p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onBackToHomepage}
                      className="bg-[#D94E04] hover:bg-[#BF4303] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
                    >
                      Primary Orange CTA
                    </button>
                    <button
                      type="button"
                      onClick={onBackToHomepage}
                      className="bg-[#0046B8] hover:bg-[#003791] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
                    >
                      Royal Blue Action
                    </button>
                    <button
                      type="button"
                      onClick={onBackToHomepage}
                      className="bg-white hover:bg-[#EEF4FC] text-[#0046B8] border border-[#CBD5E1] text-sm font-medium px-4 py-2.5 rounded-md transition-colors cursor-pointer"
                    >
                      Secondary Outline
                    </button>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold text-[#64748B] mb-2">
                    Sparing Crimson Red Accent Usage
                  </p>
                  <div className="bg-white border border-[#C81E1E] rounded-md px-3.5 py-2.5 text-sm text-[#0B162C]">
                    invalid-email-format
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-[#C81E1E]">
                    Validation error: Please enter a valid corporate email address.
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E2E8F0]">
                  <p className="text-xs font-semibold text-[#64748B] mb-2">
                    Restraint Checklist
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#475569]">
                    <li>• Zero decorative gradients or visual clutter</li>
                    <li>• Single-elevation cards with crisp 1px #E2E8F0 borders</li>
                    <li>• Zero fictional metrics, certifications, or mock clients</li>
                    <li>• Accessible contrast across light and dark navy bands</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 5: Section 8 Homepage Approval Roadmap */}
      <section className="py-16 bg-[#F6F8FB]">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#0046B8]">
                <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>05. Rollout Governance</span>
              </p>
              <h2 className="mt-2 font-display text-2xl lg:text-3xl font-bold text-[#0B162C]">
                Homepage Approval Workflow
              </h2>
            </div>

            <button
              type="button"
              onClick={onBackToHomepage}
              className="whitespace-nowrap shrink-0 self-start sm:self-end bg-[#D94E04] hover:bg-[#BF4303] text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors cursor-pointer"
            >
              Review Homepage UI
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-5 gap-4">
            {APPROVAL_ROADMAP.map((stage, idx) => {
              const isCurrent = stage.status === 'Current Stage';
              const isReady = stage.status === 'Ready for Review';
              return (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                  className={`bg-white border rounded-lg p-5 flex flex-col justify-between shadow-[0_2px_8px_-3px_rgba(0,70,184,0.07)] ${
                    isCurrent
                      ? 'border-[#0046B8] border-t-2 border-t-[#0046B8]'
                      : 'border-[#D5DFEE]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#0046B8] tabular-nums">
                        Step {stage.step}
                      </span>
                      <span
                        className={`font-medium ${
                          isCurrent
                            ? 'text-[#D94E04]'
                            : isReady
                              ? 'text-[#0046B8]'
                              : 'text-[#64748B]'
                        }`}
                      >
                        {stage.status}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-sm font-bold text-[#0B162C] leading-snug">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">{stage.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
