import { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, type ActiveView } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { ProductsSection } from './components/ProductsSection';
import { EcosystemSection } from './components/EcosystemSection';
import { WhyTaslaSection } from './components/WhyTaslaSection';
import { ApproachSection } from './components/ApproachSection';
import { InsightsSection } from './components/InsightsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DesignSystemView } from './components/DesignSystemView';
import { AmbientBackground } from './components/AmbientBackground';
import type { ServiceDivisionId } from './data/companyData';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeServiceId, setActiveServiceId] = useState<ServiceDivisionId | undefined>(undefined);
  const [activeIndustryId, setActiveIndustryId] = useState<string | undefined>(undefined);
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);

  const scrollToSection = (sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleNavigateView = (view: ActiveView, sectionId?: string) => {
    if (view !== activeView) {
      setActiveView(view);
      if (view === 'design-system') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        window.setTimeout(() => scrollToSection(sectionId), 60);
      }
    } else if (view === 'home') {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenContactWithTopic = (topic: string) => {
    setContactTopic(topic);
    if (activeView !== 'home') {
      setActiveView('home');
      window.setTimeout(() => scrollToSection('contact'), 60);
    } else {
      scrollToSection('contact');
    }
  };

  const handleCareersClick = () => {
    handleOpenContactWithTopic('Careers & Talent Inquiries');
  };

  const handleSelectIndustryFromHub = (industryId: string) => {
    setActiveIndustryId(industryId);
    scrollToSection(`industry-${industryId}`);
  };

  const handleSelectServiceFromFooter = (serviceId: ServiceDivisionId) => {
    setActiveServiceId(serviceId);
    if (activeView !== 'home') {
      setActiveView('home');
      window.setTimeout(() => scrollToSection(`service-${serviceId}`), 60);
    } else {
      scrollToSection(`service-${serviceId}`);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#060D1D] text-white">
        {/* Global Animated Atmospheric Background Across Entire Application */}
        <AmbientBackground />

        <Header
          activeView={activeView}
          onNavigateView={handleNavigateView}
          onCareersClick={handleCareersClick}
        />

        <main className="relative z-10 flex-1">
          <ErrorBoundary
            fallback={
              <div className="max-w-[1200px] mx-auto px-6 py-28 text-center">
                <p className="font-display text-xl font-bold text-white">
                  Tasla Soft Private Limited
                </p>
                <p className="mt-2 text-sm text-[#CBD5E1]">
                  Please reload the preview to refresh the application view.
                </p>
              </div>
            }
          >
            <AnimatePresence mode="wait">
              {activeView === 'home' ? (
                <motion.div
                  key="home-view"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* 1. Opening Hero Section */}
                  <HeroSection
                    onExploreServices={() => scrollToSection('services')}
                    onTalkToExperts={() =>
                      handleOpenContactWithTopic('General Consultation & Technology Advisory')
                    }
                  />

                  {/* 2. About Tasla Soft – Who We Are */}
                  <AboutSection onDiscoverClick={() => scrollToSection('why-tasla')} />

                  {/* 3. Our Core Technology Capabilities */}
                  <CapabilitiesSection
                    onExploreCapabilities={() => scrollToSection('services')}
                    onSelectIndustry={handleSelectIndustryFromHub}
                  />

                  {/* 4. Our Services (7 Service Divisions) */}
                  <ServicesSection
                    activeServiceId={activeServiceId}
                    onServiceSelect={setActiveServiceId}
                    onExploreServices={(divisionTitle) =>
                      handleOpenContactWithTopic(
                        divisionTitle || 'General Consultation & Technology Advisory',
                      )
                    }
                  />

                  {/* 5. Industries We Serve (with Embedded Continuous Scrolling Client Logos) */}
                  <IndustriesSection
                    activeIndustryId={activeIndustryId}
                    onSelectIndustry={setActiveIndustryId}
                    onExploreIndustries={() => scrollToSection('products')}
                  />

                  {/* 7. Products & Digital Platforms */}
                  <ProductsSection
                    onExploreProducts={() =>
                      handleOpenContactWithTopic('Products & Digital Platforms')
                    }
                  />

                  {/* 8. Technology Ecosystem */}
                  <EcosystemSection />

                  {/* 9. Why Choose Tasla Soft? */}
                  <WhyTaslaSection />

                  {/* 10. Our Approach (Creative Interactive Glass Cyclic Loop) */}
                  <ApproachSection />

                  {/* 11. Insights & Resources (Interactive Glass Explorer) */}
                  <InsightsSection
                    onExploreInsights={(topic) =>
                      handleOpenContactWithTopic(
                        topic ? `Insights & Briefing: ${topic}` : 'Insights & Technical Briefings',
                      )
                    }
                  />

                  {/* 12. Final Call to Action & Inquiry Form */}
                  <ContactSection preselectedTopic={contactTopic} />
                </motion.div>
              ) : (
                <motion.div
                  key="design-system-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <DesignSystemView onBackToHomepage={() => handleNavigateView('home', 'top')} />
                </motion.div>
              )}
            </AnimatePresence>
          </ErrorBoundary>
        </main>

        {/* 13. Footer & Legal Links */}
        <Footer
          onNavigateView={handleNavigateView}
          onSelectService={handleSelectServiceFromFooter}
          onCareersClick={handleCareersClick}
        />
      </div>
    </MotionConfig>
  );
}
