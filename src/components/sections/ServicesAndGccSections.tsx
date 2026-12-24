import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  MapPin,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import {
  EINVOICE_PROCESS,
  ENGAGEMENT_MODELS_GENERAL,
  GCC_ENGAGEMENT_MODELS,
  GCC_FOCUS_AREAS,
  GCC_STAGES,
  PRACTICE_AREAS,
} from '../../data/sigmasoftData';

const serviceKey = (index: number, field: string) =>
  `services.practiceAreas.${index}.${field}`;

const gccStageKey = (slug: string, field: string) =>
  `services.gcc.stages.${slug}.${field}`;

const capabilityKey = (category: string, field: string) =>
  `services.capabilities.${category}.${field}`;

/* =========================================================
   05. WHAT WE DO
========================================================= */

export function WhatWeDoSection() {
  const { t } = useTranslation();
  const [digital, einvoice, consulting] = PRACTICE_AREAS;

  return (
    <section
      id="what-we-do"
      className="py-20 md:py-24 bg-[#0B2233] text-[#F7FAFC] border-b border-[#1C3B4E]"
    >
      <div className="container-corporate space-y-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
              {t('services.whatWeDo.eyebrow')}
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">
            {t('services.whatWeDo.heading')}
          </h2>
        </div>

        {/* 01. Digital, Cloud & AI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[13px] font-bold tracking-widest text-[#00C8C8]">
              {digital.number}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">
              {t(serviceKey(0, 'title'))}
            </h3>
            <p className="text-[15px] text-[#7E909E] leading-relaxed">
              {t(serviceKey(0, 'tagline'))}
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {digital.services.map((svc, idx) => (
              <div
                key={svc.name}
                className={`p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 ${
                  idx === 3
                    ? 'bg-[#071B2A] border-[#00C8C8]/50 hover:border-[#00C8C8]'
                    : 'bg-[#102C40] border-[#1C3B4E] hover:border-[#00C8C8]'
                }`}
              >
                <h4 className="text-lg font-bold text-[#F7FAFC] mb-1.5">
                  {t(serviceKey(0, `services.${idx}.name`))}
                </h4>
                <p className="text-[14px] text-[#F7FAFC]/75 leading-relaxed">
                  {t(serviceKey(0, `services.${idx}.summary`))}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 02. E-Invoice, Compliance & ERP */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#071B2A] border border-[#1C3B4E] space-y-8">
          <div className="max-w-2xl">
            <div className="text-[13px] font-bold tracking-widest text-[#00C8C8] mb-2">
              {einvoice.number}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">
              {t(serviceKey(1, 'title'))}
            </h3>
            <p className="mt-2 text-[15px] text-[#7E909E]">
              {t(serviceKey(1, 'tagline'))}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {einvoice.services.map((svc, idx) => (
              <div
                key={svc.name}
                className="p-5 rounded-xl bg-[#102C40] border border-[#1C3B4E] hover:border-[#00C8C8] transition-colors"
              >
                <div className="w-7 h-[2px] bg-[#00C8C8] mb-3" />
                <h4 className="text-[16px] font-bold text-[#F7FAFC] mb-1.5">
                  {t(serviceKey(1, `services.${idx}.name`))}
                </h4>
                <p className="text-[13.5px] text-[#F7FAFC]/70 leading-relaxed">
                  {t(serviceKey(1, `services.${idx}.summary`))}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#1C3B4E]">
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#00C8C8] mb-4">
              {t('services.whatWeDo.einvoiceProcessTitle')}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EINVOICE_PROCESS.map((step, idx) => (
                <div
                  key={step.step}
                  className="bg-[#0B2233] border border-[#1C3B4E] p-4 rounded-xl"
                >
                  <span className="text-[11px] font-bold text-[#00C8C8]">
                    {step.step}
                  </span>
                  <div className="text-[15px] font-bold text-[#F7FAFC] mt-1">
                    {t(`services.whatWeDo.einvoiceSteps.${idx}.title`)}
                  </div>
                  <p className="text-[13px] text-[#7E909E] mt-1">
                    {t(`services.whatWeDo.einvoiceSteps.${idx}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 03. Consulting, GCC & Offshore */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[13px] font-bold tracking-widest text-[#00C8C8]">
              {consulting.number}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">
              {t(serviceKey(2, 'title'))}
            </h3>
            <p className="text-[15px] text-[#7E909E] leading-relaxed">
              {t(serviceKey(2, 'tagline'))}
            </p>
          </div>

          <div className="lg:col-span-8 bg-[#102C40] border border-[#1C3B4E] rounded-2xl divide-y divide-[#1C3B4E]">
            {consulting.services.map((svc, idx) => (
              <div
                key={svc.name}
                className="p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <h4 className="text-[16px] font-bold text-[#F7FAFC] flex items-center gap-2">
                    {idx === 4 && (
                      <ShieldCheck className="w-4 h-4 text-[#00C8C8]" />
                    )}
                    <span>
                      {t(serviceKey(2, `services.${idx}.name`))}
                    </span>
                  </h4>
                  <p className="text-[14px] text-[#7E909E] mt-1">
                    {t(serviceKey(2, `services.${idx}.summary`))}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   06. GCC SOLUTIONS
========================================================= */

export function GccSolutionsSection() {
  const { t } = useTranslation();

  const [activeStageSlug, setActiveStageSlug] = useState<string>(
    GCC_STAGES[0].slug
  );

  const [expandedModel, setExpandedModel] = useState<string>(
    GCC_ENGAGEMENT_MODELS[0].name
  );

  const activeStage =
    GCC_STAGES.find((stage) => stage.slug === activeStageSlug) ??
    GCC_STAGES[0];

  const activeStageIndex = GCC_STAGES.findIndex(
    (stage) => stage.slug === activeStage.slug
  );

  return (
    <section
      id="gcc-solutions"
      className="py-20 md:py-24 bg-[#F3F7F9] text-[#172A38] border-b border-[#DCE5EA]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              {t('services.gcc.eyebrow')}
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold leading-tight text-[#172A38]">
            {t('services.gcc.heading')}
          </h2>

          <p className="mt-3 text-[16px] text-[#7E909E]">
            {t('services.gcc.subtitle')}
          </p>
        </div>

        {/* Interactive 5 Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
          {GCC_STAGES.map((stage, idx) => {
            const isSelected = stage.slug === activeStageSlug;

            return (
              <button
                key={stage.slug}
                type="button"
                onClick={() => setActiveStageSlug(stage.slug)}
                className={`text-left p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between min-h-[148px] cursor-pointer ${
                  isSelected
                    ? 'bg-[#071B2A] text-[#F7FAFC] border-[#00C8C8] shadow-md'
                    : 'bg-white text-[#172A38] border-[#DCE5EA] hover:border-[#00C8C8] shadow-xs'
                }`}
              >
                <div>
                  <div
                    className={`text-[12px] font-bold tracking-wider mb-1.5 ${
                      isSelected ? 'text-[#00C8C8]' : 'text-[#00AFAF]'
                    }`}
                  >
                    {stage.number}
                  </div>
                  <div className="text-[17px] font-bold leading-snug">
                    {t(gccStageKey(stage.slug, 'title'))}
                  </div>
                </div>

                <div
                  className={`text-[12.5px] mt-3 leading-snug ${
                    isSelected ? 'text-[#F7FAFC]/75' : 'text-[#7E909E]'
                  }`}
                >
                  {t(gccStageKey(stage.slug, 'shortDesc'))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Stage Detail Panel */}
        <div className="p-7 sm:p-9 rounded-2xl bg-white border border-[#DCE5EA] shadow-xs mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#00AFAF]">
                {t('services.gcc.stageLabel')} {activeStage.number}
              </div>

              <h3 className="text-2xl font-bold text-[#172A38]">
                {t(gccStageKey(activeStage.slug, 'fullTitle'))}
              </h3>

              <p className="text-[15px] text-[#7E909E] leading-relaxed">
                {t(gccStageKey(activeStage.slug, 'overview'))}
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l border-[#DCE5EA] lg:pl-8">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#7E909E] mb-3">
                {t('services.gcc.deliverablesTitle')}
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStage.deliverables.map((_, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[14px] text-[#172A38] bg-[#F3F7F9] p-3.5 rounded-xl border border-[#DCE5EA]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C8C8] mt-0.5 shrink-0" />
                    <span>
                      {t(gccStageKey(activeStage.slug, `deliverables.${idx}`))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Engagement Models & Focus Areas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-[#172A38] mb-2">
                {t('services.gcc.engagementModelsTitle')}
              </h3>

              <p className="text-[14.5px] text-[#7E909E] leading-relaxed">
                {t('services.gcc.engagementModelsDescription')}
              </p>
            </div>

            <div>
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#00AFAF] mb-3">
                {t('services.gcc.focusAreasTitle')}
              </div>

              <div className="flex flex-wrap gap-2">
                {GCC_FOCUS_AREAS.map((_, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 text-[13px] font-medium bg-white border border-[#DCE5EA] text-[#172A38] rounded-lg"
                  >
                    {t(`services.gcc.focusAreas.${idx}`)}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#071B2A] border border-[#1C3B4E] flex items-start gap-3 text-[#F7FAFC]">
              <MapPin className="w-5 h-5 text-[#00C8C8] shrink-0 mt-0.5" />
              <p className="text-[14px] text-[#F7FAFC]/85 leading-relaxed">
                {t('services.gcc.locationStatement')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {GCC_ENGAGEMENT_MODELS.map((model, idx) => {
              const isOpen = expandedModel === model.name;

              return (
                <div
                  key={model.name}
                  className="bg-white border border-[#DCE5EA] rounded-xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedModel(isOpen ? '' : model.name)
                    }
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#F3F7F9]/60 transition-colors cursor-pointer"
                  >
                    <div>
                      <h4 className="text-[17px] font-bold text-[#172A38]">
                        {t(`services.gcc.models.${idx}.name`)}
                      </h4>

                      <p className="text-[13.5px] text-[#7E909E] mt-1">
                        {t(`services.gcc.models.${idx}.summary`)}
                      </p>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-[#00C8C8] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#DCE5EA] text-[14px] text-[#172A38] leading-relaxed bg-[#F3F7F9]/60">
                      {t(`services.gcc.models.${idx}.details`)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   07. OUR CAPABILITIES
========================================================= */

export function CapabilitiesSection() {
  const { t } = useTranslation();
  const [expandedCat, setExpandedCat] = useState<string>('digital');

  const toggleCat = (key: string) => {
    setExpandedCat((prev) => (prev === key ? '' : key));
  };

  const digitalItems = ['digitalEngineering', 'cloudTransformation', 'dataAnalytics', 'ai'];
  const einvoiceItems = ['einvoicing', 'taxCompliance', 'erpIntegration', 'enterpriseApplications'];
  const testingGroups = ['manual', 'automated', 'practices'];

  return (
    <section
      id="capabilities"
      className="py-20 md:py-24 bg-white border-b border-[#DCE5EA]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              {t('services.capabilities.eyebrow')}
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">
            {t('services.capabilities.heading')}
          </h2>

          <p className="mt-3 text-[15.5px] text-[#7E909E]">
            {t('services.capabilities.description')}
          </p>
        </div>

        <div className="space-y-4">
          {/* CATEGORY 01: DIGITAL, CLOUD & AI */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('digital')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  01 / {t('services.capabilities.categoryLabel')}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  {t(capabilityKey('digital', 'title'))}
                </h3>
              </div>

              <ChevronDown
                className={`w-5 h-5 text-[#00C8C8] transition-transform ${
                  expandedCat === 'digital' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedCat === 'digital' && (
              <div className="p-6 sm:p-8 bg-white border-t border-[#DCE5EA] grid grid-cols-1 md:grid-cols-2 gap-5">
                {digitalItems.map((key) => (
                  <div
                    key={key}
                    className="p-6 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors space-y-3"
                  >
                    <h4 className="text-lg font-bold text-[#172A38]">
                      {t(capabilityKey(key, 'title'))}
                    </h4>

                    <p className="text-[14px] text-[#172A38]/85">
                      {t(capabilityKey(key, 'description'))}
                    </p>

                    <div className="pt-2 border-t border-[#DCE5EA] text-[13px] space-y-1">
                      <div>
                        <strong className="text-[#00AFAF]">
                          {t('services.capabilities.skillsLabel')}:
                        </strong>{' '}
                        <span className="text-[#7E909E]">
                          {t(capabilityKey(key, 'skills'))}
                        </span>
                      </div>

                      <div>
                        <strong className="text-[#00AFAF]">
                          {t('services.capabilities.typicalWorkLabel')}:
                        </strong>{' '}
                        <span className="text-[#7E909E]">
                          {t(capabilityKey(key, 'work'))}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CATEGORY 02: E-INVOICE, COMPLIANCE & ERP */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('einvoice')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  02 / {t('services.capabilities.categoryLabel')}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  {t(capabilityKey('einvoice', 'title'))}
                </h3>
              </div>

              <ChevronDown
                className={`w-5 h-5 text-[#00C8C8] transition-transform ${
                  expandedCat === 'einvoice' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedCat === 'einvoice' && (
              <div className="p-6 sm:p-8 bg-white border-t border-[#DCE5EA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {einvoiceItems.map((key) => (
                  <div
                    key={key}
                    className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors"
                  >
                    <h4 className="text-lg font-bold text-[#172A38] mb-3">
                      {t(capabilityKey(key, 'title'))}
                    </h4>

                    <ul className="space-y-1.5 text-[14px] text-[#7E909E]">
                      {[0, 1, 2, 3].map((idx) => {
                        const value = t(
                          capabilityKey(key, `items.${idx}`),
                          { defaultValue: '' }
                        );

                        return value ? <li key={idx}>• {value}</li> : null;
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CATEGORY 03: CONSULTING, GCC & OFFSHORE */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('consulting')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  03 / {t('services.capabilities.categoryLabel')}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  {t(capabilityKey('consulting', 'title'))}
                </h3>
              </div>

              <ChevronDown
                className={`w-5 h-5 text-[#00C8C8] transition-transform ${
                  expandedCat === 'consulting' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedCat === 'consulting' && (
              <div className="p-6 sm:p-8 bg-white border-t border-[#DCE5EA] space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {['professionalConsulting', 'gccBot', 'offshoreTeams'].map((key) => (
                    <div
                      key={key}
                      className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA]"
                    >
                      <h4 className="text-lg font-bold text-[#172A38] mb-2">
                        {t(capabilityKey(key, 'title'))}
                      </h4>
                      <p className="text-[14px] text-[#7E909E]">
                        {t(capabilityKey(key, 'description'))}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#00AFAF] mb-3">
                    {t('services.capabilities.engagementModelsTitle')}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {ENGAGEMENT_MODELS_GENERAL.map((_, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-[#DCE5EA] bg-[#F3F7F9] text-[13.5px]"
                      >
                        <div className="font-bold text-[#172A38] mb-1">
                          {t(`services.capabilities.engagementModels.${idx}.title`)}
                        </div>
                        <div className="text-[#7E909E]">
                          {t(`services.capabilities.engagementModels.${idx}.suitedFor`)}
                        </div>
                        <div className="text-[#00AFAF] font-medium mt-1.5">
                          {t(`services.capabilities.engagementModels.${idx}.output`)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* CATEGORY 04: TESTING & QUALITY ASSURANCE */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('testing')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  04 / {t('services.capabilities.categoryLabel')}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5 flex items-center gap-2.5">
                  <span>{t(capabilityKey('testing', 'title'))}</span>
                  <ClipboardCheck className="w-5 h-5 text-[#00C8C8]" />
                </h3>
              </div>

              <ChevronDown
                className={`w-5 h-5 text-[#00C8C8] transition-transform ${
                  expandedCat === 'testing' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedCat === 'testing' && (
              <div className="p-6 sm:p-8 bg-white border-t border-[#DCE5EA] grid grid-cols-1 md:grid-cols-3 gap-5">
                {testingGroups.map((group) => (
                  <div
                    key={group}
                    className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors"
                  >
                    <h4 className="text-lg font-bold text-[#172A38] mb-3 pb-2 border-b border-[#DCE5EA]">
                      {t(capabilityKey('testing', `${group}.title`))}
                    </h4>

                    <ul className="space-y-1.5 text-[14px] text-[#7E909E]">
                      {Array.from({ length: 8 }, (_, idx) => {
                        const value = t(
                          capabilityKey('testing', `${group}.items.${idx}`),
                          { defaultValue: '' }
                        );

                        return value ? <li key={idx}>• {value}</li> : null;
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* CATEGORY 05: CYBERSECURITY & OPERATIONS */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('security')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  05 / {t('services.capabilities.categoryLabel')}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  {t(capabilityKey('security', 'title'))}
                </h3>
              </div>

              <ChevronDown
                className={`w-5 h-5 text-[#00C8C8] transition-transform ${
                  expandedCat === 'security' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {expandedCat === 'security' && (
              <div className="p-6 sm:p-8 bg-white border-t border-[#DCE5EA] grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#071B2A] border border-[#1C3B4E] text-[#F7FAFC] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xl font-bold">
                      {t(capabilityKey('security', 'cybersecurityTitle'))}
                    </h4>

                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#00C8C8]">
                      <Shield className="w-4 h-4" />
                      <span>{t(capabilityKey('security', 'partner'))}</span>
                    </span>
                  </div>

                  <ul className="space-y-2 text-[14px] text-[#F7FAFC]/85">
                    {Array.from({ length: 4 }, (_, idx) => (
                      <li key={idx}>
                        • {t(capabilityKey('security', `cybersecurityItems.${idx}`))}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[#1C3B4E] flex flex-wrap gap-2">
                    {['ISO 27001', 'SOC 2', 'GDPR', 'HIPAA', 'PCI DSS'].map((std) => (
                      <span
                        key={std}
                        className="px-2.5 py-1 text-[12px] font-semibold bg-[#102C40] border border-[#1C3B4E] text-[#00C8C8] rounded-md"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] space-y-4">
                  <h4 className="text-xl font-bold text-[#172A38]">
                    {t(capabilityKey('security', 'managedServicesTitle'))}
                  </h4>

                  <ul className="space-y-2.5 text-[14.5px] text-[#172A38]">
                    {Array.from({ length: 4 }, (_, idx) => (
                      <li key={idx}>
                        • {t(capabilityKey('security', `managedServicesItems.${idx}`))}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}