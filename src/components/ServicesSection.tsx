import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Cloud,
  Headphones,
  HeartPulse,
  Landmark,
  Layers,
  ListChecks,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from 'motion/react';
import {
  BPO_SERVICE_DIVISION,
  PORTFOLIO_IMAGES,
  SERVICE_DIVISIONS,
  type BpoSubGroup,
  type ServiceBreakdownItem,
  type ServiceDivisionId,
} from '../data/companyData';

interface ServicesSectionProps {
  activeServiceId?: ServiceDivisionId;
  onServiceSelect?: (id: ServiceDivisionId) => void;
  onExploreServices: (divisionTitle?: string) => void;
}

interface UnifiedServiceCard {
  number: string;
  id: ServiceDivisionId;
  title: string;
  tags: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  items?: string[];
  breakdown?: ServiceBreakdownItem[];
  bpoGroups?: BpoSubGroup[];
}

const SERVICE_ICONS: Record<ServiceDivisionId, typeof Bot> = {
  'ai-data': Bot,
  'enterprise-automation': Workflow,
  'cloud-engineering': Cloud,
  cybersecurity: ShieldCheck,
  'healthcare-life-sciences': HeartPulse,
  'banking-fintech': Landmark,
  'bpo-services': Headphones,
};

const SERVICE_IMAGES: Record<ServiceDivisionId, string> = {
  'ai-data': '/src/assets/images/principle_innovation_1795160950995.jpg',
  'enterprise-automation': PORTFOLIO_IMAGES.enterpriseOperations,
  'cloud-engineering': PORTFOLIO_IMAGES.softwareEngineering,
  cybersecurity: '/src/assets/images/principle_trust_1795160965200.jpg',
  'healthcare-life-sciences': '/src/assets/images/industry_healthcare_1795585420871.jpg',
  'banking-fintech': '/src/assets/images/industry_banking_1795585422472.jpg',
  'bpo-services': '/src/assets/images/principle_professionalism_1795160955852.jpg',
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

// Calm, smooth continuous scrolling pace (pixels per second)
const SCROLL_SPEED_PX_PER_SEC = 54;

export function ServicesSection({
  activeServiceId,
  onExploreServices,
}: ServicesSectionProps) {
  const allServices = useMemo<UnifiedServiceCard[]>(() => {
    const standard = SERVICE_DIVISIONS.map((div) => ({
      number: div.number,
      id: div.id,
      title: div.title,
      tags: div.tags,
      subtitle: div.subtitle,
      description: div.description,
      imageUrl: SERVICE_IMAGES[div.id],
      items: div.items,
      breakdown: div.breakdown,
    }));

    const bpo: UnifiedServiceCard = {
      number: BPO_SERVICE_DIVISION.number,
      id: BPO_SERVICE_DIVISION.id,
      title: BPO_SERVICE_DIVISION.title,
      tags: BPO_SERVICE_DIVISION.tags,
      subtitle: BPO_SERVICE_DIVISION.subtitle,
      description: BPO_SERVICE_DIVISION.description,
      imageUrl: SERVICE_IMAGES['bpo-services'],
      bpoGroups: BPO_SERVICE_DIVISION.groups,
    };

    return [...standard, bpo];
  }, []);

  const total = allServices.length;
  const loopedServices = useMemo(() => [...allServices, ...allServices], [allServices]);
  const shouldReduceMotion = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const offsetPxRef = useRef(0);
  const nudgePxRef = useRef(0);
  const isTrackHoveredRef = useRef(false);
  const lastExternalIdRef = useRef<ServiceDivisionId | undefined>(undefined);
  const ignoreHoverUntilRef = useRef(0);

  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedKey, setPinnedKey] = useState<string | null>(null);
  const [modalService, setModalService] = useState<UnifiedServiceCard | null>(null);
  const [spotlights, setSpotlights] = useState<Record<string, { x: number; y: number }>>({});

  const activeKey = hoveredKey ?? pinnedKey;

  // Close breakdown modal on Escape & prevent background scroll while open
  useEffect(() => {
    if (!modalService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalService]);

  // Handle genuine external navigation jumps (e.g. clicking a service link in Footer)
  useEffect(() => {
    if (!activeServiceId || activeServiceId === lastExternalIdRef.current) return;
    lastExternalIdRef.current = activeServiceId;
    const matchIndex = allServices.findIndex((s) => s.id === activeServiceId);
    const track = trackRef.current;
    if (matchIndex >= 0 && track) {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        offsetPxRef.current = (matchIndex / total) * halfWidth;
        track.style.transform = `translate3d(${-offsetPxRef.current.toFixed(2)}px, 0, 0)`;
        setPinnedKey(`${activeServiceId}__0`);
      }
    }
  }, [activeServiceId, allServices, total]);

  // Smooth, glitch-free continuous horizontal scrolling — pauses when hovered, pinned, or modal open
  useAnimationFrame((_, delta) => {
    const track = trackRef.current;
    if (!track) return;

    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const dt = Math.min(delta, 50) / 1000;

    if (Math.abs(nudgePxRef.current) > 0.5) {
      const step = nudgePxRef.current * Math.min(1, dt * 10);
      offsetPxRef.current += step;
      nudgePxRef.current -= step;
    } else if (
      !shouldReduceMotion &&
      !isTrackHoveredRef.current &&
      pinnedKey === null &&
      modalService === null
    ) {
      offsetPxRef.current += SCROLL_SPEED_PX_PER_SEC * dt;
    }

    // Wrap cleanly inside [0, halfWidth) and preserve pinned card seamlessly across loop seam
    if (offsetPxRef.current >= halfWidth) {
      offsetPxRef.current -= halfWidth;
      setPinnedKey((prev) => (prev?.endsWith('__1') ? prev.replace('__1', '__0') : prev));
    } else if (offsetPxRef.current < 0) {
      offsetPxRef.current += halfWidth;
      setPinnedKey((prev) => (prev?.endsWith('__0') ? prev.replace('__0', '__1') : prev));
    }

    track.style.transform = `translate3d(${-offsetPxRef.current.toFixed(2)}px, 0, 0)`;
  });

  const handlePointerMove = (cardKey: string, e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlights((prev) => ({
      ...prev,
      [cardKey]: {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      },
    }));
  };

  const handleNudge = (direction: -1 | 1) => {
    setPinnedKey(null);
    nudgePxRef.current += direction * 340;
  };

  const handleNextServiceCard = (e: MouseEvent<HTMLButtonElement>, currentLoopIdx: number) => {
    e.stopPropagation();
    const nextLoopIdx = (currentLoopIdx + 1) % loopedServices.length;
    const nextService = loopedServices[nextLoopIdx];
    const nextCopyIdx = nextLoopIdx < total ? 0 : 1;
    ignoreHoverUntilRef.current = performance.now() + 450;
    setHoveredKey(null);
    setPinnedKey(`${nextService.id}__${nextCopyIdx}`);
    nudgePxRef.current += 340;
  };

  const ModalIcon = modalService ? SERVICE_ICONS[modalService.id] : Layers;

  return (
    <section
      id="services"
      className="relative bg-transparent border-b border-white/10 text-white py-16 lg:py-20 scroll-mt-24 overflow-hidden"
    >
      {/* Hidden anchor markers for deep-linking */}
      <div className="sr-only" aria-hidden="true">
        {allServices.map((s) => (
          <span key={s.id} id={`service-${s.id}`} />
        ))}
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
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Our Services | Seven Integrated Practice Divisions</span>
            </p>
            <h2 className="mt-2.5 font-display text-3xl lg:text-[36px] font-bold text-white tracking-[-0.02em] leading-[1.16] text-balance">
              Comprehensive Technology &amp; Business Solutions
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-[1.65] text-[#CBD5E1]">
              Tasla Soft delivers integrated technology, engineering and business process solutions
              through seven specialised practice divisions. From AI-powered applications and
              enterprise automation to cloud engineering, industry-specific platforms and business
              process outsourcing, we help organisations address operational challenges and advance
              their digital capabilities.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => handleNudge(-1)}
              aria-label="Scroll services left"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-xl border border-white/18 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleNudge(1)}
              aria-label="Scroll services right"
              className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] backdrop-blur-xl border border-white/18 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Continuous Scrolling Row of Frosted Glass Wake-Up Cards */}
      <div
        className="mt-10 relative w-full overflow-hidden py-4"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') {
            isTrackHoveredRef.current = true;
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse') {
            isTrackHoveredRef.current = false;
            setHoveredKey(null);
          }
        }}
      >
        {/* Subtle Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-20 bg-gradient-to-r from-[#060D1D]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-20 bg-gradient-to-l from-[#060D1D]/85 to-transparent"
        />

        <div ref={trackRef} className="flex items-stretch w-max will-change-transform px-6">
          {loopedServices.map((service, idx) => {
            const copyIdx = idx < total ? 0 : 1;
            const cardKey = `${service.id}__${copyIdx}`;
            const Icon = SERVICE_ICONS[service.id];
            const isAwake = activeKey === cardKey;
            const hasActiveSibling = activeKey !== null && !isAwake;
            const spot = spotlights[cardKey];

            return (
              <div
                key={cardKey}
                role="button"
                tabIndex={copyIdx === 0 ? 0 : -1}
                aria-expanded={isAwake}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && performance.now() > ignoreHoverUntilRef.current) {
                    isTrackHoveredRef.current = true;
                    setHoveredKey(cardKey);
                  }
                }}
                onMouseMove={(e) => handlePointerMove(cardKey, e)}
                onClick={() => setPinnedKey((prev) => (prev === cardKey ? null : cardKey))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPinnedKey((prev) => (prev === cardKey ? null : cardKey));
                  }
                }}
                className={`group relative shrink-0 mr-4 sm:mr-5 h-[395px] sm:h-[420px] rounded-2xl overflow-hidden cursor-pointer select-none transition-[width,transform,opacity,border-color,box-shadow,background-color] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                  isAwake
                    ? 'w-[350px] sm:w-[490px] lg:w-[540px] bg-[#0B162C]/72 backdrop-blur-2xl border border-[#7AA7F9]/70 shadow-[0_24px_60px_-16px_rgba(0,70,184,0.65),0_0_32px_-10px_rgba(242,101,34,0.4)] -translate-y-1.5 z-20'
                    : hasActiveSibling
                      ? 'w-[285px] sm:w-[305px] bg-white/[0.04] backdrop-blur-xl border border-white/12 opacity-75 hover:opacity-100'
                      : 'w-[295px] sm:w-[325px] bg-white/[0.05] backdrop-blur-xl border border-white/16 hover:border-[#7AA7F9]/55 shadow-[0_14px_36px_-18px_rgba(0,0,0,0.65)]'
                }`}
              >
                {/* Bright Atmospheric Photo Depth Layer Behind Frosted Glass */}
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`pointer-events-none absolute inset-0 w-full h-full object-cover object-center brightness-[1.24] contrast-[1.06] saturate-[1.1] transition-all duration-500 ${
                    isAwake
                      ? 'opacity-50 scale-105'
                      : 'opacity-85 group-hover:opacity-95 scale-100 group-hover:scale-105'
                  }`}
                />

                {/* Targeted Frosted Glass Tint Scrim */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-all duration-300 ${
                    isAwake
                      ? 'bg-gradient-to-br from-[#071022]/88 via-[#0B162C]/82 to-[#0046B8]/32 backdrop-blur-[6px]'
                      : 'bg-gradient-to-t from-[#060D1D]/92 via-[#071022]/28 to-transparent group-hover:via-[#071022]/18'
                  }`}
                />

                {/* Top Specular Frosted Glass Edge */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-300 ${
                    isAwake
                      ? 'opacity-100 bg-gradient-to-r from-transparent via-white/80 to-transparent'
                      : 'opacity-55 bg-gradient-to-r from-transparent via-white/45 to-transparent'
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
                            : 'bg-[#060D1D]/45 border-white/25 text-white group-hover:border-[#7AA7F9]/60'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isAwake ? 'text-[#F26522]' : 'text-white/90'
                        }`}
                      >
                        {service.number}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleNextServiceCard(e, idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.stopPropagation();
                        }
                      }}
                      aria-label={`Go to next service: ${loopedServices[(idx + 1) % loopedServices.length].title}`}
                      title={`Next: ${loopedServices[(idx + 1) % loopedServices.length].title}`}
                      className={`w-8 h-8 rounded-full border backdrop-blur-md flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9] ${
                        isAwake
                          ? 'bg-[#D94E04] hover:bg-[#F26522] border-[#F26522] text-white rotate-45'
                          : 'bg-[#060D1D]/40 border-white/25 text-white/85 group-hover:bg-white/18 group-hover:text-white'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Bottom Heading & Smooth Woken Details Reveal */}
                  <div className="mt-3 flex flex-col justify-end">
                    <h3
                      className={`font-display font-bold tracking-[-0.02em] leading-snug transition-all duration-300 ${
                        isAwake
                          ? 'text-lg sm:text-[21px] text-white'
                          : 'text-lg sm:text-[19px] text-white'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-1 text-xs leading-snug ${
                        isAwake
                          ? 'text-[#7AA7F9] font-medium'
                          : 'text-[#CBD5E1] line-clamp-2'
                      }`}
                    >
                      {isAwake ? service.tags : service.subtitle}
                    </p>

                    <AnimatePresence initial={false}>
                      {isAwake && (
                        <motion.div
                          key={`${cardKey}-details`}
                          initial={{ opacity: 0, height: 0, y: 8 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: 4 }}
                          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                          className="overflow-hidden"
                        >
                          <div className="pt-2">
                            <p className="text-[12.5px] leading-[1.55] text-[#E2E8F0] line-clamp-3">
                              {service.description}
                            </p>

                            {/* Standard Divisions 01–06 Categories */}
                            {service.items && (
                              <ul className="mt-3 pt-3 border-t border-white/14 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5">
                                {service.items.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-1.5 text-xs text-white/95 leading-snug"
                                  >
                                    <Check
                                      className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {/* Division 07 BPO 4-Pillar Compact Summary (A, B, C, D) */}
                            {service.bpoGroups && (
                              <div className="mt-3 pt-3 border-t border-white/14 grid grid-cols-2 gap-2">
                                {service.bpoGroups.map((grp) => (
                                  <div
                                    key={grp.title}
                                    className="rounded-lg bg-white/[0.06] border border-white/12 px-2.5 py-1.5"
                                  >
                                    <p className="text-[11px] font-bold text-white leading-tight">
                                      <span className="text-[#F26522] mr-1">{grp.code}.</span>
                                      {grp.title}
                                    </p>
                                    <p className="mt-0.5 text-[10.5px] text-[#CBD5E1] leading-snug line-clamp-1">
                                      {grp.subtitle}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="mt-3.5 pt-3 border-t border-white/14 flex flex-wrap items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModalService(service);
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-medium px-3.5 py-1.5 transition-colors cursor-pointer"
                              >
                                <ListChecks className="w-3.5 h-3.5 text-[#7AA7F9]" aria-hidden="true" />
                                <span>Full Service Breakdown</span>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiet Interactive Guidance Footer */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 mt-2">
        <p className="text-xs text-[#94A3B8]">
          Move your cursor over or tap any service card to pause scrolling, wake its scope, or open
          the full category-by-category service breakdown.
        </p>
      </div>

      {/* Frosted Glass Complete Service Breakdown Modal (Portaled Above Header at z-[100]) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {modalService && (
              <motion.div
                key="service-breakdown-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                aria-label={`${modalService.title} Service Breakdown`}
                className="fixed inset-0 z-[100] bg-[#040914]/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
                onClick={() => setModalService(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="bg-[#0B162C]/96 backdrop-blur-2xl text-white rounded-3xl border border-white/20 max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <div className="p-5 sm:p-6 border-b border-white/12 flex items-start justify-between gap-4 shrink-0">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0046B8] to-[#0B63E5] border border-white/30 text-white flex items-center justify-center shrink-0">
                        <ModalIcon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="font-mono text-xs font-semibold text-[#F26522] tabular-nums">
                          Division {modalService.number} · {modalService.tags}
                        </p>
                        <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                          {modalService.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1] max-w-3xl">
                          {modalService.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalService(null)}
                      aria-label="Close service breakdown"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/[0.08] border border-white/18 text-white/85 hover:text-white hover:bg-white/18 shrink-0 cursor-pointer transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Detailed Service Breakdown Body */}
                  <div className="p-5 sm:p-6 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(122,167,249,0.35)_transparent] space-y-5">
                    {/* Divisions 01–06 Clean 3x2 Full-View Grid */}
                    {modalService.breakdown && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3.5">
                        {modalService.breakdown.map((row) => (
                          <div
                            key={row.category}
                            className="h-full rounded-2xl bg-white/[0.045] border border-white/12 p-4 flex flex-col"
                          >
                            <p className="font-display text-sm font-bold text-white flex items-start gap-2">
                              <Check
                                className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{row.category}</span>
                            </p>
                            <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#CBD5E1]">
                              {row.services}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Division 07 Complete 4-Part BPO Breakdown (A, B, C, D) */}
                    {modalService.bpoGroups && (
                      <div className="space-y-4">
                        {modalService.bpoGroups.map((group) => (
                          <div
                            key={group.code}
                            className="rounded-2xl bg-white/[0.035] border border-white/12 p-4 sm:p-5"
                          >
                            <div className="pb-2.5 border-b border-white/10">
                              <h4 className="font-display text-base font-bold text-white">
                                <span className="text-[#F26522] mr-1.5">{group.code}.</span>
                                {group.title}
                              </h4>
                              <p className="mt-0.5 text-xs text-[#7AA7F9]">{group.subtitle}</p>
                            </div>

                            {group.breakdown ? (
                              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-3">
                                {group.breakdown.map((row) => (
                                  <div
                                    key={row.category}
                                    className="h-full rounded-xl bg-white/[0.04] border border-white/10 p-3.5"
                                  >
                                    <p className="font-display text-xs sm:text-[13px] font-bold text-white">
                                      {row.category}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                                      {row.services}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {group.items.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#E2E8F0]"
                                  >
                                    <Check
                                      className="w-3.5 h-3.5 text-[#F26522] shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Modal Footer CTA */}
                  <div className="px-5 sm:px-6 py-4 border-t border-white/12 bg-white/[0.025] flex flex-wrap items-center justify-between gap-3 shrink-0">
                    <p className="text-xs text-[#94A3B8]">{modalService.subtitle}</p>
                    <button
                      type="button"
                      onClick={() => {
                        const title = modalService.title;
                        setModalService(null);
                        onExploreServices(title);
                      }}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#D94E04] hover:bg-[#BF4303] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 shadow-[0_6px_20px_-4px_rgba(217,78,4,0.55)] transition-colors cursor-pointer"
                    >
                      <span>Discuss {modalService.title}</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
