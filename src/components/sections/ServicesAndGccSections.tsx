import { useState } from 'react';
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

/* 05. WHAT WE DO — Dark Navy (#0B2233) with Contrasting Service Cards */
export function WhatWeDoSection() {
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
              What We Do
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">Practice Areas</h2>
        </div>

        {/* 01. Digital, Cloud & AI */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-[13px] font-bold tracking-widest text-[#00C8C8]">
              {digital.number}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">{digital.title}</h3>
            <p className="text-[15px] text-[#7E909E] leading-relaxed">{digital.tagline}</p>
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
                <h4 className="text-lg font-bold text-[#F7FAFC] mb-1.5">{svc.name}</h4>
                <p className="text-[14px] text-[#F7FAFC]/75 leading-relaxed">{svc.summary}</p>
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
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">{einvoice.title}</h3>
            <p className="mt-2 text-[15px] text-[#7E909E]">{einvoice.tagline}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {einvoice.services.map((svc) => (
              <div
                key={svc.name}
                className="p-5 rounded-xl bg-[#102C40] border border-[#1C3B4E] hover:border-[#00C8C8] transition-colors"
              >
                <div className="w-7 h-[2px] bg-[#00C8C8] mb-3" />
                <h4 className="text-[16px] font-bold text-[#F7FAFC] mb-1.5">{svc.name}</h4>
                <p className="text-[13.5px] text-[#F7FAFC]/70 leading-relaxed">{svc.summary}</p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[#1C3B4E]">
            <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#00C8C8] mb-4">
              E-Invoicing &amp; Tax Compliance Delivery Process
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EINVOICE_PROCESS.map((step) => (
                <div key={step.step} className="bg-[#0B2233] border border-[#1C3B4E] p-4 rounded-xl">
                  <span className="text-[11px] font-bold text-[#00C8C8]">{step.step}</span>
                  <div className="text-[15px] font-bold text-[#F7FAFC] mt-1">{step.title}</div>
                  <p className="text-[13px] text-[#7E909E] mt-1">{step.description}</p>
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
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F7FAFC]">{consulting.title}</h3>
            <p className="text-[15px] text-[#7E909E] leading-relaxed">{consulting.tagline}</p>
          </div>

          <div className="lg:col-span-8 bg-[#102C40] border border-[#1C3B4E] rounded-2xl divide-y divide-[#1C3B4E]">
            {consulting.services.map((svc) => (
              <div key={svc.name} className="p-5 flex items-start justify-between gap-4">
                <div>
                  <h4 className="text-[16px] font-bold text-[#F7FAFC] flex items-center gap-2">
                    {svc.name === 'Cybersecurity' && (
                      <ShieldCheck className="w-4 h-4 text-[#00C8C8]" />
                    )}
                    <span>{svc.name}</span>
                  </h4>
                  <p className="text-[14px] text-[#7E909E] mt-1">{svc.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 06. GCC SOLUTIONS — Light Background (#F3F7F9) with Structured Interactive Stages */
export function GccSolutionsSection() {
  const [activeStageSlug, setActiveStageSlug] = useState<string>(GCC_STAGES[0].slug);
  const [expandedModel, setExpandedModel] = useState<string>(GCC_ENGAGEMENT_MODELS[0].name);

  const activeStage = GCC_STAGES.find((s) => s.slug === activeStageSlug) ?? GCC_STAGES[0];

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
              Flagship Offering — GCC Solutions
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold leading-tight text-[#172A38]">
            Build Your Global Capability Center in India with Confidence
          </h2>
          <p className="mt-3 text-[16px] text-[#7E909E]">
            GCC-as-a-Service: A structured path from idea to ownership transfer.
          </p>
        </div>

        {/* Interactive 5 Stages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
          {GCC_STAGES.map((stage) => {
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
                  <div className="text-[17px] font-bold leading-snug">{stage.title}</div>
                </div>
                <div
                  className={`text-[12.5px] mt-3 leading-snug ${
                    isSelected ? 'text-[#F7FAFC]/75' : 'text-[#7E909E]'
                  }`}
                >
                  {stage.shortDesc}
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
                Stage {activeStage.number}
              </div>
              <h3 className="text-2xl font-bold text-[#172A38]">{activeStage.fullTitle}</h3>
              <p className="text-[15px] text-[#7E909E] leading-relaxed">{activeStage.overview}</p>
            </div>
            <div className="lg:col-span-7 lg:border-l border-[#DCE5EA] lg:pl-8">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#7E909E] mb-3">
                Key Activities &amp; Deliverables
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#172A38] bg-[#F3F7F9] p-3.5 rounded-xl border border-[#DCE5EA]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00C8C8] mt-0.5 shrink-0" />
                    <span>{item}</span>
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
              <h3 className="text-2xl font-bold text-[#172A38] mb-2">GCC Engagement Models</h3>
              <p className="text-[14.5px] text-[#7E909E] leading-relaxed">
                Select an engagement model to view how SigmaSoft structures governance, operations
                and ownership transfer.
              </p>
            </div>

            <div>
              <div className="text-[12px] font-semibold uppercase tracking-wider text-[#00AFAF] mb-3">
                GCC Focus Areas
              </div>
              <div className="flex flex-wrap gap-2">
                {GCC_FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="px-3.5 py-1.5 text-[13px] font-medium bg-white border border-[#DCE5EA] text-[#172A38] rounded-lg"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#071B2A] border border-[#1C3B4E] flex items-start gap-3 text-[#F7FAFC]">
              <MapPin className="w-5 h-5 text-[#00C8C8] shrink-0 mt-0.5" />
              <p className="text-[14px] text-[#F7FAFC]/85 leading-relaxed">
                Delivered from our Global Development and Capability Center in Madhapur, Hyderabad.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {GCC_ENGAGEMENT_MODELS.map((model) => {
              const isOpen = expandedModel === model.name;
              return (
                <div
                  key={model.name}
                  className="bg-white border border-[#DCE5EA] rounded-xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedModel(isOpen ? '' : model.name)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-[#F3F7F9]/60 transition-colors cursor-pointer"
                  >
                    <div>
                      <h4 className="text-[17px] font-bold text-[#172A38]">{model.name}</h4>
                      <p className="text-[13.5px] text-[#7E909E] mt-1">{model.summary}</p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00C8C8] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[#DCE5EA] text-[14px] text-[#172A38] leading-relaxed bg-[#F3F7F9]/60">
                      {model.details}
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

/* 07. OUR CAPABILITIES — Light Background (#FFFFFF) */
export function CapabilitiesSection() {
  const [expandedCat, setExpandedCat] = useState<string>('digital');

  const toggleCat = (key: string) => {
    setExpandedCat((prev) => (prev === key ? '' : key));
  };

  return (
    <section id="capabilities" className="py-20 md:py-24 bg-white border-b border-[#DCE5EA]">
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              Our Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">
            Technical &amp; Delivery Capabilities
          </h2>
          <p className="mt-3 text-[15.5px] text-[#7E909E]">
            Expand each category to inspect detailed skills, compliance frameworks and typical
            delivery work.
          </p>
        </div>

        <div className="space-y-4">
          {/* Category 1: Digital, Cloud & AI */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('digital')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  01 / Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  Digital, Cloud &amp; AI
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
                {[
                  {
                    title: 'Digital Engineering',
                    desc: 'New product builds, application development and modernization of legacy systems.',
                    skills: '.NET, Java, web and mobile',
                    work: 'Platform rebuilds, API layers, legacy migration',
                  },
                  {
                    title: 'Cloud Transformation',
                    desc: 'Cloud assessment, migration and cloud-native development, including FinOps.',
                    skills: 'Cloud architecture, DevOps, FinOps',
                    work: 'Landing zones, workload migration, cost optimization',
                  },
                  {
                    title: 'Data & Analytics',
                    desc: 'Data platforms, pipelines, reporting and data governance.',
                    skills: 'Data engineering, BI, data quality',
                    work: 'Data warehouse builds, dashboards, data migration',
                  },
                  {
                    title: 'AI & Generative AI',
                    desc: 'AI assistants, agent-based automation, document processing and ML models.',
                    skills: 'LLM applications, AI agents, ML engineering',
                    work: 'Invoice processing agents, knowledge assistants, process automation',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-6 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors space-y-3"
                  >
                    <h4 className="text-lg font-bold text-[#172A38]">{item.title}</h4>
                    <p className="text-[14px] text-[#172A38]/85">{item.desc}</p>
                    <div className="pt-2 border-t border-[#DCE5EA] text-[13px] space-y-1">
                      <div>
                        <strong className="text-[#00AFAF]">Skills:</strong>{' '}
                        <span className="text-[#7E909E]">{item.skills}</span>
                      </div>
                      <div>
                        <strong className="text-[#00AFAF]">Typical work:</strong>{' '}
                        <span className="text-[#7E909E]">{item.work}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Category 2: E-Invoice, Compliance & ERP */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('einvoice')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  02 / Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  E-Invoice, Compliance &amp; ERP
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
                {[
                  {
                    title: 'E-Invoicing',
                    items: ['Invoice generation', 'Validation', 'Submission'],
                  },
                  {
                    title: 'Tax Compliance',
                    items: ['Reporting', 'Reconciliation', 'Audit trail'],
                  },
                  {
                    title: 'ERP Integration',
                    items: ['Connecting invoicing and tax data to ERP systems'],
                  },
                  {
                    title: 'Enterprise Applications',
                    items: ['ERP', 'CRM', 'Workflow automation'],
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors"
                  >
                    <h4 className="text-lg font-bold text-[#172A38] mb-3">{item.title}</h4>
                    <ul className="space-y-1.5 text-[14px] text-[#7E909E]">
                      {item.items.map((i) => (
                        <li key={i}>• {i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Category 3: Cybersecurity & Operations */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('security')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  03 / Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  Cybersecurity &amp; Operations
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
                    <h4 className="text-xl font-bold">Cybersecurity</h4>
                    <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#00C8C8]">
                      <Shield className="w-4 h-4" />
                      <span>With Endurance Security</span>
                    </span>
                  </div>
                  <ul className="space-y-2 text-[14px] text-[#F7FAFC]/85">
                    <li>• Security, risk and vulnerability assessments</li>
                    <li>• Penetration testing</li>
                    <li>• Zero Trust, identity and access management, data protection</li>
                    <li>• Threat monitoring, incident response and security operations</li>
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
                  <h4 className="text-xl font-bold text-[#172A38]">Managed Services</h4>
                  <ul className="space-y-2.5 text-[14.5px] text-[#172A38]">
                    <li>• Application managed services: L1, L2, L3 support</li>
                    <li>• Cloud managed services: infrastructure, backup and recovery</li>
                    <li>• DevSecOps: CI/CD, infrastructure as code, secure releases</li>
                    <li>• Site reliability engineering and capacity planning</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Category 4: Consulting, GCC & Offshore */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('consulting')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  04 / Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5">
                  Consulting, GCC &amp; Offshore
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
                  <div className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA]">
                    <h4 className="text-lg font-bold text-[#172A38] mb-2">
                      Professional Consulting
                    </h4>
                    <p className="text-[14px] text-[#7E909E]">
                      Roadmaps, operating models, PMO and governance.
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA]">
                    <h4 className="text-lg font-bold text-[#172A38] mb-2">GCC &amp; BOT Services</h4>
                    <p className="text-[14px] text-[#7E909E]">
                      Build-Operate-Transfer and Managed GCCs.
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA]">
                    <h4 className="text-lg font-bold text-[#172A38] mb-2">Offshore Teams</h4>
                    <p className="text-[14px] text-[#7E909E]">
                      Dedicated teams and specialist staffing.
                    </p>
                  </div>
                </div>

                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#00AFAF] mb-3">
                    Engagement Models
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {ENGAGEMENT_MODELS_GENERAL.map((m) => (
                      <div
                        key={m.title}
                        className="p-4 rounded-xl border border-[#DCE5EA] bg-[#F3F7F9] text-[13.5px]"
                      >
                        <div className="font-bold text-[#172A38] mb-1">{m.title}</div>
                        <div className="text-[#7E909E]">{m.suitedFor}</div>
                        <div className="text-[#00AFAF] font-medium mt-1.5">{m.output}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* Category 5: Testing & Quality Assurance */}
          <div className="border border-[#DCE5EA] rounded-2xl overflow-hidden shadow-xs">
            <button
              type="button"
              onClick={() => toggleCat('testing')}
              className="w-full p-6 bg-[#F3F7F9] hover:bg-[#EDF3F6] text-left flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#00AFAF]">
                  05 / Category
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#172A38] mt-0.5 flex items-center gap-2.5">
                  <span>Testing &amp; Quality Assurance</span>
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
                {[
                  {
                    title: 'Manual Testing',
                    items: [
                      'Functional Testing',
                      'Regression Testing',
                      'Smoke and Sanity Testing',
                      'Integration Testing',
                      'System Testing',
                      'User Acceptance Testing (UAT)',
                      'Exploratory Testing',
                      'Compatibility Testing',
                    ],
                  },
                  {
                    title: 'Automated Testing',
                    items: [
                      'UI Automation Testing',
                      'API Automation Testing',
                      'Regression Automation',
                      'End-to-End Testing',
                      'Cross-Browser Automation',
                      'Test Script Development and Maintenance',
                      'Automated Test Execution and Reporting',
                    ],
                  },
                  {
                    title: 'Testing Practices',
                    items: [
                      'Test Planning and Strategy',
                      'Test Case Design and Execution',
                      'Defect Identification and Tracking',
                      'Test Coverage and Quality Assessment',
                      'Continuous Testing',
                      'Quality Assurance and Release Validation',
                    ],
                  },
                ].map((group) => (
                  <div
                    key={group.title}
                    className="p-5 rounded-xl bg-[#F3F7F9] border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors"
                  >
                    <h4 className="text-lg font-bold text-[#172A38] mb-3 pb-2 border-b border-[#DCE5EA]">
                      {group.title}
                    </h4>
                    <ul className="space-y-1.5 text-[14px] text-[#7E909E]">
                      {group.items.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
