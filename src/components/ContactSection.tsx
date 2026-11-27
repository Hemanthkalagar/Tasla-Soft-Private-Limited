import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BPO_SERVICE_DIVISION, COMPANY_INFO, SERVICE_DIVISIONS } from '../data/companyData';

interface ContactSectionProps {
  preselectedTopic?: string;
}

interface FormState {
  fullName: string;
  email: string;
  company: string;
  region: string;
  solutionArea: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  company?: string;
  message?: string;
}

const SOLUTION_TOPICS = [
  'General Consultation & Technology Advisory',
  ...SERVICE_DIVISIONS.map((d) => d.title),
  BPO_SERVICE_DIVISION.title,
  'Products & Digital Platforms',
  'Insights & Technical Briefings',
  'Careers & Talent Inquiries',
];

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  company: '',
  region: 'India',
  solutionArea: SOLUTION_TOPICS[0],
  message: '',
};

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const formWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      solutionArea: preselectedTopic,
    }));
  }, [preselectedTopic]);

  const focusInquiryForm = (topicOverride?: string) => {
    if (topicOverride) {
      setSubmittedData(null);
      setForm((prev) => ({ ...prev, solutionArea: topicOverride }));
    }
    formWrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!state.email.trim()) {
      nextErrors.email = 'Please enter a valid business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      nextErrors.email =
        'Please enter a properly formatted email address (e.g., name@company.com).';
    }
    if (!state.company.trim()) {
      nextErrors.company = 'Please enter your company or organisation name.';
    }
    if (!state.message.trim() || state.message.trim().length < 15) {
      nextErrors.message = 'Please provide a brief project overview (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
    setForm(INITIAL_FORM);
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof FormErrors];
        return next;
      });
    }
  };

  const activeTopicOptions = SOLUTION_TOPICS.includes(form.solutionArea)
    ? SOLUTION_TOPICS
    : [...SOLUTION_TOPICS, form.solutionArea];

  return (
    <section
      id="contact"
      className="relative bg-transparent text-white scroll-mt-24 overflow-hidden"
    >
      {/* Ambient Atmospheric Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-12 left-[14%] w-[460px] h-[460px] rounded-full bg-[#0046B8]/25 blur-[130px]" />
        <div className="absolute bottom-12 right-[10%] w-[440px] h-[440px] rounded-full bg-[#D94E04]/22 blur-[130px]" />
      </div>

      {/* Frosted Glass Final Call-To-Action Band */}
      <div className="relative z-10 py-14 lg:py-16 border-b border-white/10">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="rounded-3xl bg-white/[0.06] backdrop-blur-2xl border border-white/16 p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]"
          >
            <div className="max-w-2xl">
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.1em] text-[#7AA7F9]">
                Start a Conversation
              </p>
              <h2
                className="mt-2.5 font-display font-bold text-white tracking-[-0.025em] leading-[1.15] text-balance"
                style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}
              >
                Let&apos;s Build What&apos;s Next.
              </h2>
              <p className="mt-4 text-base leading-[1.68] text-[#CBD5E1]">
                Have a business challenge, technology requirement or digital transformation
                initiative? Let&apos;s discuss how Tasla Soft can help turn your ideas into
                practical solutions.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => focusInquiryForm('General Consultation & Technology Advisory')}
                className="group whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EEF4FC] text-[#0B162C] text-sm sm:text-[15px] font-semibold px-6 py-3 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
              >
                <span>Request a Consultation</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => focusInquiryForm()}
                className="whitespace-nowrap inline-flex items-center gap-2 rounded-full border border-white/28 bg-white/10 hover:bg-white/18 backdrop-blur-xl text-white text-sm sm:text-[15px] font-medium px-5 py-3 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7AA7F9]"
              >
                <MessageSquare className="w-4 h-4 text-[#7AA7F9]" aria-hidden="true" />
                <span>Contact Our Team</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Frosted Glass Consultation & Direct Inquiry Section */}
      <div className="relative z-10 py-16 lg:py-20">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Guidance & Verified Direct Contact Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-medium text-[#7AA7F9]">
                  <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Project &amp; Career Inquiries</span>
                </p>
                <h3 className="mt-3 font-display text-2xl lg:text-[30px] font-bold text-white tracking-[-0.02em] leading-[1.2] text-balance">
                  Connect with Tasla Soft Private Limited
                </h3>
                <p className="mt-4 text-base leading-[1.68] text-[#CBD5E1]">
                  Share an overview of your operational requirements, platform roadmap, or business
                  process needs. Our team reviews every inquiry to outline a clear technical and
                  delivery path.
                </p>
              </div>

              <div className="mt-8 flex-1 flex flex-col justify-between gap-3.5">
                <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/15 text-[#7AA7F9] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#94A3B8]">Corporate Entity</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {COMPANY_INFO.legalName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/15 text-[#7AA7F9] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#94A3B8]">Direct Email</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="mt-0.5 inline-block text-sm font-medium text-[#7AA7F9] hover:text-[#F26522] transition-colors"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/15 text-[#7AA7F9] flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#94A3B8]">Corporate Website</p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {COMPANY_INFO.website}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/12 p-4">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/15 text-[#7AA7F9] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#94A3B8]">Company Address</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#CBD5E1]">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Frosted Glass Form Column */}
            <motion.div
              ref={formWrapperRef}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 flex"
            >
              <div className="w-full h-full flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 text-[#0B162C] p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)]">
                <AnimatePresence mode="wait">
                  {submittedData ? (
                    <motion.div
                      key="submitted-state"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="rounded-2xl bg-[#F4F7FC] border border-[#DCE6F5] p-7 sm:p-8"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-6 h-6 text-[#0046B8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#0B162C]">
                            Inquiry prepared for {COMPANY_INFO.shortName}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            Thank you,{' '}
                            <span className="font-semibold text-[#0B162C]">
                              {submittedData.fullName}
                            </span>
                            . Your consultation brief for{' '}
                            <span className="font-semibold text-[#0B162C]">
                              {submittedData.company}
                            </span>{' '}
                            has been recorded in this preview session. You may also reach our team
                            directly at{' '}
                            <a
                              href={`mailto:${COMPANY_INFO.email}`}
                              className="text-[#0046B8] font-medium underline"
                            >
                              {COMPANY_INFO.email}
                            </a>
                            .
                          </p>
                        </div>
                      </div>

                      <dl className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <dt className="text-xs text-slate-500">Business Email</dt>
                          <dd className="mt-0.5 font-medium text-[#0B162C]">
                            {submittedData.email}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-slate-500">Market Region</dt>
                          <dd className="mt-0.5 font-medium text-[#0B162C]">
                            {submittedData.region}
                          </dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">Topic / Service Division</dt>
                          <dd className="mt-0.5 font-medium text-[#0B162C]">
                            {submittedData.solutionArea}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={() => setSubmittedData(null)}
                          className="rounded-full bg-[#0B162C] hover:bg-[#162747] text-white text-sm font-semibold px-5 py-2.5 transition-colors duration-150 cursor-pointer"
                        >
                          Submit Another Inquiry
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="inquiry-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                        <h4 className="font-display text-lg font-bold text-[#0B162C]">
                          Request a Consultation
                        </h4>
                        <span className="text-xs text-slate-500">
                          Fields marked <span className="text-[#D94E04] font-semibold">*</span>{' '}
                          are required
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Full Name <span className="text-[#D94E04]" aria-hidden="true">*</span>
                          </label>
                          <input
                            ref={nameInputRef}
                            id="contact-name"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'error-name' : undefined}
                            placeholder="Enter your name"
                            className={`mt-1.5 w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] transition-colors ${
                              errors.fullName ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          {errors.fullName && (
                            <p
                              id="error-name"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.fullName}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Business Email{' '}
                            <span className="text-[#D94E04]" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'error-email' : undefined}
                            placeholder="name@organisation.com"
                            className={`mt-1.5 w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] transition-colors ${
                              errors.email ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          {errors.email && (
                            <p
                              id="error-email"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="contact-company"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Company / Organisation{' '}
                            <span className="text-[#D94E04]" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="contact-company"
                            type="text"
                            required
                            value={form.company}
                            onChange={(e) => updateField('company', e.target.value)}
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? 'error-company' : undefined}
                            placeholder="Organisation name"
                            className={`mt-1.5 w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] transition-colors ${
                              errors.company ? 'border-red-500' : 'border-slate-300'
                            }`}
                          />
                          {errors.company && (
                            <p
                              id="error-company"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.company}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-region"
                            className="block text-sm font-medium text-slate-700"
                          >
                            Market Region
                          </label>
                          <select
                            id="contact-region"
                            value={form.region}
                            onChange={(e) => updateField('region', e.target.value)}
                            className="mt-1.5 w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] transition-colors"
                          >
                            <option value="India">India</option>
                            <option value="United States">United States</option>
                            <option value="Malaysia">Malaysia</option>
                            <option value="Australia">Australia</option>
                            <option value="Hong Kong">Hong Kong</option>
                            <option value="Other International Market">
                              Other International Market
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-solution"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Service Division / Inquiry Topic
                        </label>
                        <select
                          id="contact-solution"
                          value={form.solutionArea}
                          onChange={(e) => updateField('solutionArea', e.target.value)}
                          className="mt-1.5 w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] transition-colors"
                        >
                          {activeTopicOptions.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-medium text-slate-700"
                        >
                          Requirement Overview{' '}
                          <span className="text-[#D94E04]" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          required
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'error-message' : undefined}
                          placeholder="Briefly describe your operational goals, required technology capabilities, or role inquiry."
                          className={`mt-1.5 w-full bg-slate-50 border rounded-xl px-3.5 py-2.5 text-sm text-[#0B162C] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0046B8]/20 focus:border-[#0046B8] resize-y transition-colors ${
                            errors.message ? 'border-red-500' : 'border-slate-300'
                          }`}
                        />
                        {errors.message && (
                          <p
                            id="error-message"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.985 }}
                          transition={{ duration: 0.15 }}
                          className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 rounded-full bg-[#D94E04] hover:bg-[#BF4303] text-white text-sm font-medium px-6 py-3 shadow-[0_6px_20px_-4px_rgba(217,78,4,0.45)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0046B8]"
                        >
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Submit Project Inquiry</span>
                        </motion.button>
                        <p className="text-xs text-slate-500">
                          All project discussions are handled with strict corporate confidentiality.
                        </p>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
