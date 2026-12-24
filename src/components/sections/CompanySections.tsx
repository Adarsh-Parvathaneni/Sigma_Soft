import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  FileCheck2,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';

import {
  CASE_STUDIES,
  COMPANY_METRICS,
  CONTACT_INFO,
  JOURNEY_MILESTONES,
  type CaseStudyData,
} from '../../data/sigmasoftData';

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =========================================================
   01. HERO SECTION
========================================================= */

export function HeroSection() {
  const { t } = useTranslation();
  const heroMetrics = COMPANY_METRICS.slice(0, 3);

  const heroOfferings = [
    {
      title: t('hero.offerings.digital.title'),
      subtitle: t('hero.offerings.digital.subtitle'),
      targetId: 'what-we-do',
      icon: Cpu,
    },
    {
      title: t('hero.offerings.gcc.title'),
      subtitle: t('hero.offerings.gcc.subtitle'),
      targetId: 'gcc-solutions',
      icon: Building2,
    },
    {
      title: t('hero.offerings.erp.title'),
      subtitle: t('hero.offerings.erp.subtitle'),
      targetId: 'capabilities',
      icon: FileCheck2,
    },
    {
      title: t('hero.offerings.security.title'),
      subtitle: t('hero.offerings.security.subtitle'),
      targetId: 'capabilities',
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="home"
      className="relative bg-[#071B2A] text-[#F7FAFC] pt-[132px] pb-20 md:pt-[156px] md:pb-28 overflow-hidden bg-architectural-grid"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -right-24 top-12 w-[560px] h-[560px] opacity-[0.06]">
          <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
            <rect x="20" y="20" width="360" height="360" stroke="#F7FAFC" strokeWidth="1" />
            <rect x="70" y="70" width="260" height="260" stroke="#00C8C8" strokeWidth="1.5" />
            <path
              d="M270 110H135L210 200L135 290H270"
              stroke="#F7FAFC"
              strokeWidth="12"
              strokeLinecap="square"
            />
            <line x1="20" y1="200" x2="380" y2="200" stroke="#F7FAFC" strokeWidth="0.75" />
            <line x1="200" y1="20" x2="200" y2="380" stroke="#F7FAFC" strokeWidth="0.75" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-[#1C3B4E]" />
      </div>

      <div className="container-corporate relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-6 px-3 py-1.5 rounded-full bg-[#102C40] border border-[#1C3B4E]">
              <span className="w-2 h-2 rounded-full bg-[#00C8C8]" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
                {t('hero.eyebrow')}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] tracking-tight text-[#F7FAFC]">
              <span className="text-[#00C8C8]">{t('hero.headingFirst')}</span>
              {t('hero.headingMiddle')}
              <span className="text-[#00C8C8]">{t('hero.headingLast')}</span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#F7FAFC]/80 leading-relaxed max-w-2xl font-normal">
              {t('hero.subtitle')}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A] hover:bg-[#00AFAF] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{t('hero.contactButton')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToId('capabilities')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded-lg bg-[#0B2233] border border-[#1C3B4E] text-[#F7FAFC] hover:border-[#00C8C8] transition-all duration-200 cursor-pointer"
              >
                <span>{t('hero.exploreButton')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#1C3B4E] bg-[#0B2233] p-6 sm:p-7 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#1C3B4E]">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
                  {t('hero.pillarsTitle')}
                </span>
                <span className="text-[11.5px] text-[#7E909E]">
                  {t('hero.location')}
                </span>
              </div>

              <div className="space-y-2.5">
                {heroOfferings.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.targetId + item.title}
                      type="button"
                      onClick={() => scrollToId(item.targetId)}
                      className="w-full text-start p-3.5 rounded-xl bg-[#102C40] border border-[#1C3B4E] hover:border-[#00C8C8] transition-all duration-200 flex items-center justify-between gap-3 group cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-[#00C8C8]/12 text-[#00C8C8] flex items-center justify-center shrink-0 group-hover:bg-[#00C8C8]/20 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>

                        <div>
                          <div className="text-[14px] font-semibold text-[#F7FAFC]">
                            {item.title}
                          </div>
                          <div className="text-[12px] text-[#7E909E] mt-0.5">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>

                      <ArrowRight className="w-4 h-4 text-[#7E909E] group-hover:text-[#00C8C8] transition-colors shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-[#1C3B4E] grid grid-cols-1 sm:grid-cols-3 gap-8">
          {heroMetrics.map((metric, index) => (
            <div key={metric.value} className="flex items-baseline gap-4">
              <span className="font-[Manrope] text-4xl sm:text-[42px] font-bold text-[#00C8C8] tracking-tight">
                {metric.value}
              </span>
              <span className="text-[14px] text-[#F7FAFC]/75 leading-snug">
                {t(`company.trackRecord.metrics.${index}.description`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   02. ABOUT US
========================================================= */

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-20 md:py-24 bg-white border-b border-[#DCE5EA]">
      <div className="container-corporate">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-[#DCE5EA]">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
                {t('company.about.eyebrow')}
              </span>
            </div>

            <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38] leading-tight">
              {t('company.about.heading')}
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-[16px] leading-relaxed text-[#172A38]">
            <p>{t('company.about.paragraph1')}</p>

            <p className="text-[#7E909E]">
              {t('company.about.paragraph2')}
            </p>

            <div className="p-5 bg-[#F3F7F9] border-l-4 border-[#00C8C8] rounded-r-xl">
              <p className="font-medium text-[#172A38]">
                {t('company.about.certification')}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-14 border-b border-[#DCE5EA]">
          <div className="bg-[#071B2A] text-[#F7FAFC] p-9 rounded-2xl border border-[#1C3B4E] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[#00C8C8] mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#00C8C8]/12 flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                  {t('company.about.visionTitle')}
                </span>
              </div>

              <p className="text-xl sm:text-2xl font-[Manrope] font-semibold leading-snug text-[#F7FAFC]">
                {t('company.about.vision')}
              </p>
            </div>
          </div>

          <div className="bg-[#F3F7F9] text-[#172A38] p-9 rounded-2xl border border-[#DCE5EA] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2.5 text-[#00AFAF] mb-5">
                <div className="w-8 h-8 rounded-lg bg-[#00C8C8]/12 text-[#00C8C8] flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                  {t('company.about.missionTitle')}
                </span>
              </div>

              <p className="text-xl sm:text-2xl font-[Manrope] font-semibold leading-snug text-[#172A38]">
                {t('company.about.mission')}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-14">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-[#172A38]">
              {t('company.about.valuesTitle')}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[0, 1, 2, 3, 4].map((index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-[#DCE5EA] bg-[#F3F7F9] hover:border-[#00C8C8] transition-colors"
              >
                <div className="text-[12px] font-bold text-[#00AFAF] mb-3 pb-2 border-b border-[#DCE5EA]">
                  0{index + 1}
                </div>

                <h4 className="text-[17px] font-bold text-[#172A38] mb-2">
                  {t(`company.about.values.${index}.name`)}
                </h4>

                <p className="text-[13.5px] text-[#7E909E] leading-relaxed">
                  {t(`company.about.values.${index}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   03. OUR JOURNEY
========================================================= */

export function JourneySection() {
  const { t } = useTranslation();

  const [selectedId, setSelectedId] = useState<string>(
    JOURNEY_MILESTONES[0].id
  );

  const selectedMilestone =
    JOURNEY_MILESTONES.find((m) => m.id === selectedId) ??
    JOURNEY_MILESTONES[0];

  const milestoneKey = (id: string, field: string) =>
    `company.journey.milestones.${id}.${field}`;

  return (
    <section
      id="our-journey"
      className="py-20 md:py-24 bg-[#071B2A] text-[#F7FAFC] border-b border-[#1C3B4E]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
              {t('company.journey.eyebrow')}
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">
            {t('company.journey.heading')}
          </h2>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-8">
            <div
              className="absolute top-6 left-0 right-0 h-[2px] bg-[#1C3B4E]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-6 gap-4 relative z-10">
              {JOURNEY_MILESTONES.map((milestone, index) => {
                const isActive = milestone.id === selectedId;

                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setSelectedId(milestone.id)}
                    className="text-left group focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-[Manrope] font-bold text-[14px] border transition-all ${
                          isActive
                            ? 'bg-[#00C8C8] text-[#071B2A] border-[#00C8C8]'
                            : 'bg-[#102C40] text-[#F7FAFC] border-[#1C3B4E] group-hover:border-[#00C8C8]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <div
                      className={`text-[12px] font-bold uppercase tracking-wider mb-1 ${
                        isActive ? 'text-[#00C8C8]' : 'text-[#7E909E]'
                      }`}
                    >
                      {milestone.period}
                    </div>

                    <div
                      className={`text-[15px] font-bold leading-snug transition-colors ${
                        isActive
                          ? 'text-[#F7FAFC]'
                          : 'text-[#F7FAFC]/70 group-hover:text-[#F7FAFC]'
                      }`}
                    >
                      {t(milestoneKey(milestone.id, 'title'))}
                    </div>

                    <div
                      className={`mt-3 h-[3px] transition-all ${
                        isActive ? 'bg-[#00C8C8] w-full' : 'bg-transparent w-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-9 rounded-2xl bg-[#102C40] border border-[#1C3B4E]">
            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-5">
                <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#00C8C8] mb-2">
                  {selectedMilestone.period}
                </div>

                <h3 className="text-2xl font-bold text-[#F7FAFC] mb-3">
                  {t(milestoneKey(selectedMilestone.id, 'title'))}
                </h3>

                <p className="text-[15.5px] text-[#F7FAFC]/80 leading-relaxed">
                  {t(milestoneKey(selectedMilestone.id, 'summary'))}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedMilestone.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[12px] font-semibold bg-[#0B2233] border border-[#1C3B4E] text-[#00C8C8] rounded-md"
                    >
                      {t(milestoneKey(selectedMilestone.id, `tags.${index}`))}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-7 border-l border-[#1C3B4E] pl-8 space-y-3">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#7E909E]">
                  {t('company.journey.keyHighlights')}
                </div>

                <ul className="space-y-3">
                  {selectedMilestone.details.map((_, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-[15px] text-[#F7FAFC]/90 leading-relaxed"
                    >
                      <span className="w-2 h-2 rounded-xs bg-[#00C8C8] mt-2 shrink-0" />
                      <span>
                        {t(milestoneKey(selectedMilestone.id, `details.${index}`))}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden space-y-3">
          {JOURNEY_MILESTONES.map((milestone) => {
            const isOpen = milestone.id === selectedId;

            return (
              <div
                key={milestone.id}
                className="border border-[#1C3B4E] rounded-xl bg-[#102C40] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedId(isOpen ? '' : milestone.id)
                  }
                  className="w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#00C8C8]">
                      {milestone.period}
                    </div>

                    <div className="text-lg font-bold text-[#F7FAFC] mt-0.5">
                      {t(milestoneKey(milestone.id, 'title'))}
                    </div>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-[#00C8C8] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 space-y-3 border-t border-[#1C3B4E] bg-[#0B2233]">
                    <p className="text-[14.5px] text-[#F7FAFC]/85">
                      {t(milestoneKey(milestone.id, 'summary'))}
                    </p>

                    <ul className="space-y-2">
                      {milestone.details.map((_, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-[13.5px] text-[#7E909E]"
                        >
                          <span className="w-1.5 h-1.5 bg-[#00C8C8] mt-2 shrink-0" />
                          <span>
                            {t(milestoneKey(milestone.id, `details.${index}`))}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 p-7 rounded-xl bg-[#0B2233] border border-[#1C3B4E]">
          <p className="text-base sm:text-lg font-[Manrope] font-medium text-[#F7FAFC]">
            {t('company.journey.closingStatement')}
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   04. TRACK RECORD
========================================================= */

export function TrackRecordSection() {
  const { t } = useTranslation();

  const [activeCaseStudy, setActiveCaseStudy] =
    useState<CaseStudyData | null>(null);

  const caseKey = (slug: string, field: string) =>
    `company.trackRecord.cases.${slug}.${field}`;

  return (
    <section
      id="track-record"
      className="py-20 md:py-24 bg-[#F3F7F9] border-b border-[#DCE5EA]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              {t('company.trackRecord.eyebrow')}
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">
            {t('company.trackRecord.heading')}
          </h2>
        </div>

        {/* Company Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-16 border-b border-[#DCE5EA]">
          {COMPANY_METRICS.map((metric, index) => (
            <div
              key={metric.value}
              className="p-7 rounded-2xl bg-white border border-[#DCE5EA] shadow-xs hover:border-[#00C8C8] hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="font-[Manrope] text-4xl sm:text-[48px] font-bold text-[#172A38] tracking-tight leading-none">
                <span className="text-[#00AFAF]">{metric.value}</span>
              </div>

              <p className="mt-3 text-[14.5px] text-[#7E909E] leading-relaxed">
                {t(`company.trackRecord.metrics.${index}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Client Work */}
        <div className="pt-14">
          <div className="mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#172A38]">
              {t('company.trackRecord.caseStudiesTitle')}
            </h3>

            <p className="text-[14.5px] text-[#7E909E] mt-1">
              {t('company.trackRecord.caseStudiesDescription')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <button
                key={cs.slug}
                type="button"
                onClick={() => setActiveCaseStudy(cs)}
                className="text-left group bg-white p-8 rounded-2xl border border-[#DCE5EA] shadow-xs hover:border-[#00C8C8] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#7E909E]">
                      {cs.number} — {t(caseKey(cs.slug, 'category'))}
                    </span>

                    <span className="text-[12px] font-semibold px-3 py-1 bg-[#071B2A] text-[#00C8C8] rounded-md">
                      {t(caseKey(cs.slug, 'highlightMetric'))}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-[#172A38]">
                    {t(caseKey(cs.slug, 'shortTitle'))}
                  </h4>

                  <p className="mt-2.5 text-[14.5px] text-[#7E909E] leading-relaxed">
                    {t(caseKey(cs.slug, 'summary'))}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCE5EA] flex items-center justify-between text-[13.5px] font-semibold text-[#172A38] group-hover:text-[#00AFAF] transition-colors">
                  <span>{t('company.trackRecord.viewCaseStudy')}</span>

                  <ArrowUpRight className="w-4 h-4 text-[#00C8C8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-8 p-7 rounded-2xl bg-[#071B2A] border border-[#1C3B4E] text-[#F7FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-lg font-bold">
                {t('company.trackRecord.ctaTitle')}
              </div>

              <p className="text-[14px] text-[#F7FAFC]/75 mt-1">
                {t('company.trackRecord.ctaDescription', {
                  email: CONTACT_INFO.email,
                })}
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-[13.5px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A] hover:bg-[#00AFAF] transition-all shrink-0 cursor-pointer"
            >
              {t('company.trackRecord.contactButton')}
            </button>
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      {activeCaseStudy && (
        <div
          className="fixed inset-0 z-50 bg-[#071B2A]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#DCE5EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#071B2A] text-[#F7FAFC] p-6 sm:p-8 flex items-start justify-between gap-4 sticky top-0 z-10 border-b border-[#1C3B4E]">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8] mb-1.5">
                  {t('company.trackRecord.modal.eyebrow')}{' '}
                  {activeCaseStudy.number} /{' '}
                  {t(caseKey(activeCaseStudy.slug, 'category'))}
                </div>

                <h3
                  id="case-study-modal-title"
                  className="text-2xl sm:text-3xl font-bold"
                >
                  {t(caseKey(activeCaseStudy.slug, 'title'))}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                className="p-2 rounded-lg text-[#F7FAFC]/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label={t('company.trackRecord.modal.close')}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#00AFAF] mb-2">
                  {t('company.trackRecord.modal.challenge')}
                </div>

                <p className="text-[17px] text-[#172A38] leading-relaxed font-medium">
                  {t(caseKey(activeCaseStudy.slug, 'challenge'))}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {activeCaseStudy.columns.map((col, idx) => {
                  const isFinal = idx === 2;

                  return (
                    <div
                      key={idx}
                      className={`p-6 rounded-xl border ${
                        isFinal
                          ? 'bg-[#071B2A] text-[#F7FAFC] border-[#1C3B4E]'
                          : 'bg-[#F3F7F9] text-[#172A38] border-[#DCE5EA]'
                      }`}
                    >
                      <div
                        className={`text-[12px] font-bold uppercase tracking-wider pb-3 mb-4 border-b ${
                          isFinal
                            ? 'text-[#00C8C8] border-[#1C3B4E]'
                            : 'text-[#00AFAF] border-[#DCE5EA]'
                        }`}
                      >
                        {t(caseKey(activeCaseStudy.slug, `columns.${idx}.heading`))}
                      </div>

                      <ul className="space-y-3">
                        {col.items.map((_, itemIndex) => (
                          <li
                            key={itemIndex}
                            className="flex items-start gap-2.5 text-[14px]"
                          >
                            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#00C8C8]" />

                            <span
                              className={
                                isFinal
                                  ? 'text-[#F7FAFC]/90'
                                  : 'text-[#172A38]'
                              }
                            >
                              {t(
                                caseKey(
                                  activeCaseStudy.slug,
                                  `columns.${idx}.items.${itemIndex}`
                                )
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}