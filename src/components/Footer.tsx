import { useEffect, useState } from 'react';
import { Globe, Mail, MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BPO_SERVICE_DIVISION,
  BRAND_ASSETS,
  COMPANY_INFO,
  LEGAL_DOCUMENTS,
  SERVICE_DIVISIONS,
  type LegalDocKey,
  type ServiceDivisionId,
} from '../data/companyData';
import type { ActiveView } from './Header';

interface FooterProps {
  onNavigateView: (view: ActiveView, sectionId?: string) => void;
  onSelectService: (serviceId: ServiceDivisionId) => void;
  onCareersClick: () => void;
}

const ALL_FOOTER_SERVICES = [
  ...SERVICE_DIVISIONS.map((d) => ({ id: d.id, title: d.title })),
  { id: BPO_SERVICE_DIVISION.id, title: BPO_SERVICE_DIVISION.title },
];

const LEGAL_LINKS: { key: LegalDocKey; label: string }[] = [
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'terms', label: 'Terms & Conditions' },
  { key: 'cookies', label: 'Cookie Policy' },
  { key: 'disclaimer', label: 'Disclaimer' },
];

export function Footer({ onNavigateView, onSelectService, onCareersClick }: FooterProps) {
  const [logoError, setLogoError] = useState(false);
  const [activeLegalKey, setActiveLegalKey] = useState<LegalDocKey | null>(null);
  const [showVisionModal, setShowVisionModal] = useState(false);

  useEffect(() => {
    if (!activeLegalKey && !showVisionModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLegalKey(null);
        setShowVisionModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLegalKey, showVisionModal]);

  const activeLegalDoc = activeLegalKey ? LEGAL_DOCUMENTS[activeLegalKey] : null;

  return (
    <footer className="relative z-10 bg-[#050B18]/65 backdrop-blur-xl text-white overflow-hidden">
      {/* Subtle Brand Proportions Top Rule */}
      <div className="h-[2px] w-full flex opacity-85" aria-hidden="true">
        <div className="w-[74%] bg-[#0046B8]" />
        <div className="w-[21%] bg-[#F26522]" />
        <div className="w-[5%] bg-[#C81E1E]" />
      </div>

      {/* Ambient Depth Behind Frosted Footer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 left-[15%] w-[440px] h-[260px] rounded-full bg-[#0046B8]/18 blur-[120px]" />
        <div className="absolute -bottom-24 right-[12%] w-[360px] h-[240px] rounded-full bg-[#D94E04]/14 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-14 lg:py-16"
      >
        <div className="rounded-3xl bg-white/[0.035] backdrop-blur-2xl border border-white/12 p-7 sm:p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-3">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateView('home', 'top');
                }}
                className="inline-block bg-[#F2F7FF] border-2 border-[#7AA7F9] ring-1 ring-[#F26522]/75 rounded-full px-4 py-2 shadow-[0_6px_18px_-4px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
              >
                {!logoError ? (
                  <img
                    src={BRAND_ASSETS.logoHorizontal}
                    alt={COMPANY_INFO.legalName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-10 w-auto object-contain mix-blend-multiply brightness-[1.32] contrast-[1.48] saturate-[2.35]"
                  />
                ) : (
                  <span className="font-display text-lg font-bold text-[#0046B8]">TASLA SOFT</span>
                )}
              </a>

              <p className="mt-5 font-display text-xs font-bold tracking-[0.08em] text-white uppercase">
                Tasla Soft Private Limited
              </p>
              <p className="mt-1.5 text-xs font-semibold tracking-[0.12em] text-[#F26522] uppercase">
                EMPOWER. IT. SOLUTIONS.
              </p>
              <p className="mt-3 text-sm leading-[1.68] text-[#CBD5E1] max-w-xs">
                {COMPANY_INFO.worldStatement}
              </p>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white tracking-[0.01em]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'about')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setShowVisionModal(true)}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Vision &amp; Mission
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'why-tasla')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Leadership
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onCareersClick}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Careers
                  </button>
                </li>
              </ul>
            </div>

            {/* Services Column (All 7 Divisions) */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-white tracking-[0.01em]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                {ALL_FOOTER_SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="text-left hover:text-white transition-colors duration-150 cursor-pointer leading-snug"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white tracking-[0.01em]">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'insights')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Insights
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'client-logos')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Our Clients
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'insights')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Whitepapers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'products')}
                    className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                  >
                    Products
                  </button>
                </li>
              </ul>

              <h3 className="mt-6 font-display text-sm font-bold text-white tracking-[0.01em]">
                Legal
              </h3>
              <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-[#94A3B8]">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setActiveLegalKey(item.key)}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Address Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-white tracking-[0.01em]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#7AA7F9] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView('home', 'top')}
                    className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-[#7AA7F9] shrink-0" aria-hidden="true" />
                    <span>{COMPANY_INFO.website}</span>
                  </button>
                </li>
              </ul>

              <h3 className="mt-6 font-display text-sm font-bold text-white tracking-[0.01em]">
                Address
              </h3>
              <div className="mt-3 flex items-start gap-2 text-xs sm:text-[13px] leading-relaxed text-[#CBD5E1]">
                <MapPin className="w-3.5 h-3.5 text-[#7AA7F9] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Tasla Soft Private Limited, A3 Module, Quadrant-2, 5th Floor, Cyber Towers, Hitech
                  City, Madhapur, Hyderabad - 500 081.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Strip */}
          <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>&copy; {COMPANY_INFO.legalName}. All Rights Reserved.</p>
            <p>Professionalism · Innovation · Trust · Technology</p>
          </div>
        </div>
      </motion.div>

      {/* Frosted Glass Legal Policy Modal */}
      <AnimatePresence>
        {activeLegalDoc && (
          <motion.div
            key="legal-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLegalDoc.title}
            className="fixed inset-0 z-50 bg-[#040914]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveLegalKey(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0B162C]/92 backdrop-blur-2xl text-white rounded-2xl border border-white/18 max-w-lg w-full p-6 sm:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/12">
                <div>
                  <p className="text-xs font-semibold text-[#7AA7F9]">
                    {COMPANY_INFO.legalName}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-bold text-white">
                    {activeLegalDoc.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegalKey(null)}
                  aria-label="Close legal notice"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/[0.06] border border-white/14 text-white/80 hover:text-white hover:bg-white/14 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                {activeLegalDoc.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Frosted Glass Vision & Mission Modal */}
      <AnimatePresence>
        {showVisionModal && (
          <motion.div
            key="vision-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Tasla Soft Vision and Mission"
            className="fixed inset-0 z-50 bg-[#040914]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowVisionModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0B162C]/92 backdrop-blur-2xl text-white rounded-2xl border border-white/18 max-w-lg w-full p-6 sm:p-7 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/12">
                <div>
                  <p className="text-xs font-semibold text-[#F26522] tracking-[0.06em] uppercase">
                    EMPOWER. IT. SOLUTIONS.
                  </p>
                  <h4 className="mt-1 font-display text-xl font-bold text-white">
                    Vision &amp; Mission
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowVisionModal(false)}
                  aria-label="Close Vision and Mission"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-white/[0.06] border border-white/14 text-white/80 hover:text-white hover:bg-white/14 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#CBD5E1]">
                <div>
                  <p className="font-display font-bold text-white">Our Purpose</p>
                  <p className="mt-1">
                    {COMPANY_INFO.legalName} focuses on helping businesses modernize operations,
                    optimize processes, and build scalable digital capabilities aligned with real
                    business objectives.
                  </p>
                </div>
                <div>
                  <p className="font-display font-bold text-white">Integrated Delivery</p>
                  <p className="mt-1">
                    By uniting software engineering, geospatial technologies, cloud solutions, data
                    intelligence, automation, and business process services, we empower clients
                    across a connected, data-driven world.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
