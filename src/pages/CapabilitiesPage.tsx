import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

type CategoryKey = 'digital' | 'einvoice' | 'security' | 'consulting';

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'digital', label: 'Digital, Cloud & AI' },
  { key: 'einvoice', label: 'E-Invoice, Compliance & ERP' },
  { key: 'security', label: 'Cybersecurity & Operations' },
  { key: 'consulting', label: 'Consulting, GCC & Offshore' },
];

export function CapabilitiesPage() {
  const [activeTab, setActiveTab] = useState<CategoryKey | 'all'>('all');

  const showSection = (key: CategoryKey) => activeTab === 'all' || activeTab === key;

  return (
    <div>
      <PageHeader
        eyebrow="Our Capabilities"
        title="Our Capabilities"
        subtitle="Full-lifecycle engineering, cloud, data, AI, e-invoicing compliance, cybersecurity, managed services and Global Capability Center delivery."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Our Capabilities' }]}
      />

      {/* Category Filter Bar */}
      <div className="bg-white border-b border-[#172A35]/10 sticky top-[72px] z-30">
        <div className="container-corporate py-3 flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 text-[13px] font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
              activeTab === 'all'
                ? 'bg-[#172A35] text-white'
                : 'bg-[#F5F7F8] text-[#252A2E] hover:bg-[#172A35]/10'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveTab(cat.key)}
              className={`px-4 py-2 text-[13px] font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
                activeTab === cat.key
                  ? 'bg-[#172A35] text-white'
                  : 'bg-[#F5F7F8] text-[#252A2E] hover:bg-[#172A35]/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. DIGITAL, CLOUD & AI */}
      {showSection('digital') && (
        <section className="py-20 bg-white border-b border-[#172A35]/10">
          <div className="container-corporate">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  01 / Practice Category
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">Digital, Cloud &amp; AI</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                {
                  title: 'Digital Engineering',
                  description:
                    'New product builds, application development and modernization of legacy systems.',
                  skills: ['.NET', 'Java', 'Web', 'Mobile'],
                  work: ['Platform rebuilds', 'API layers', 'Legacy migration'],
                },
                {
                  title: 'Cloud Transformation',
                  description:
                    'Cloud assessment, migration and cloud-native development, including FinOps.',
                  skills: ['Cloud architecture', 'DevOps', 'FinOps'],
                  work: ['Landing zones', 'Workload migration', 'Cost optimization'],
                },
                {
                  title: 'Data & Analytics',
                  description: 'Data platforms, pipelines, reporting and data governance.',
                  skills: ['Data engineering', 'BI', 'Data quality'],
                  work: ['Data warehouse builds', 'Dashboards', 'Data migration'],
                },
                {
                  title: 'AI & Generative AI',
                  description:
                    'AI assistants, agent-based automation, document processing and ML models.',
                  skills: ['LLM applications', 'AI agents', 'ML engineering'],
                  work: [
                    'Invoice processing agents',
                    'Knowledge assistants',
                    'Process automation',
                  ],
                  dark: true,
                },
              ].map((cap) => (
                <div
                  key={cap.title}
                  className={`p-8 rounded-[4px] border flex flex-col justify-between ${
                    cap.dark
                      ? 'bg-[#172A35] text-white border-[#172A35]'
                      : 'bg-[#F5F7F8] text-[#252A2E] border-[#172A35]/10'
                  }`}
                >
                  <div>
                    <h3
                      className={`text-2xl font-bold mb-3 ${
                        cap.dark ? 'text-white' : 'text-[#172A35]'
                      }`}
                    >
                      {cap.title}
                    </h3>
                    <p
                      className={`text-[15px] leading-relaxed mb-6 ${
                        cap.dark ? 'text-white/80' : 'text-[#252A2E]'
                      }`}
                    >
                      {cap.description}
                    </p>
                  </div>

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t ${
                      cap.dark ? 'border-white/15' : 'border-[#172A35]/10'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-[11.5px] font-semibold uppercase tracking-wider mb-2 ${
                          cap.dark ? 'text-[#527B94]' : 'text-[#253746]'
                        }`}
                      >
                        Skills
                      </div>
                      <ul className="space-y-1 text-[13.5px]">
                        {cap.skills.map((s) => (
                          <li key={s} className={cap.dark ? 'text-white/85' : 'text-[#252A2E]'}>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div
                        className={`text-[11.5px] font-semibold uppercase tracking-wider mb-2 ${
                          cap.dark ? 'text-[#527B94]' : 'text-[#253746]'
                        }`}
                      >
                        Typical Work
                      </div>
                      <ul className="space-y-1 text-[13.5px]">
                        {cap.work.map((w) => (
                          <li key={w} className={cap.dark ? 'text-white/85' : 'text-[#687078]'}>
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. E-INVOICE, COMPLIANCE & ERP */}
      {showSection('einvoice') && (
        <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
          <div className="container-corporate">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 bg-[#527B94]" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                    02 / Practice Category
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-[#172A35]">
                  E-Invoice, Compliance &amp; ERP
                </h2>
              </div>
              <Link
                to="/what-we-do/e-invoice-compliance-erp"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#172A35] hover:underline"
              >
                <span>View E-Invoicing Methodology</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white border border-[#172A35]/10 rounded-[4px] divide-y divide-[#172A35]/10">
              {[
                {
                  title: 'E-Invoicing',
                  items: ['Invoice generation', 'Validation', 'Submission'],
                  detail:
                    'Avalara Certified Implementation Partner for E-Invoicing and Live Reporting, with connectors for SAP, Oracle NetSuite, Microsoft Dynamics and Workday.',
                },
                {
                  title: 'Tax Compliance',
                  items: ['Reporting', 'Reconciliation', 'Audit trail'],
                  detail:
                    'End-to-end mandate assessment, configuration, validation rules, monitoring, exception handling and mandate updates.',
                },
                {
                  title: 'ERP Integration',
                  items: ['Connecting invoicing and tax data to ERP systems'],
                  detail:
                    'Integration of invoicing and tax data with standard and custom ERPs through connectors or APIs.',
                },
                {
                  title: 'Enterprise Applications',
                  items: ['ERP', 'CRM', 'Workflow automation'],
                  detail:
                    'Enterprise application implementation, integration and workflow automation for finance and core operations.',
                },
              ].map((row) => (
                <div
                  key={row.title}
                  className="p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-3">
                    <h3 className="text-xl font-bold text-[#172A35]">{row.title}</h3>
                  </div>
                  <div className="lg:col-span-5 text-[14.5px] text-[#687078] leading-relaxed">
                    {row.detail}
                  </div>
                  <div className="lg:col-span-4 flex flex-wrap gap-2">
                    {row.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 text-[12.5px] font-medium bg-[#F5F7F8] border border-[#172A35]/10 text-[#172A35] rounded-[2px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. CYBERSECURITY & OPERATIONS */}
      {showSection('security') && (
        <section className="py-20 bg-white border-b border-[#172A35]/10">
          <div className="container-corporate">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  03 / Practice Category
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">
                Cybersecurity &amp; Operations
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Cybersecurity */}
              <div className="p-8 rounded-[4px] bg-[#172A35] text-white flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-2xl font-bold">Cybersecurity</h3>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#527B94]">
                      <Shield className="w-4 h-4" />
                      <span>Delivered with Endurance Security</span>
                    </span>
                  </div>
                  <ul className="space-y-3 mt-6 text-[14.5px] text-white/85">
                    {[
                      'Security, risk and vulnerability assessments',
                      'Penetration testing',
                      'Zero Trust, identity and access management, data protection',
                      'Threat monitoring, incident response and security operations',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#527B94] mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/15">
                  <div className="text-[11.5px] font-semibold uppercase tracking-wider text-white/60 mb-3">
                    Compliance Areas
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['ISO 27001', 'SOC 2', 'GDPR', 'HIPAA', 'PCI DSS'].map((std) => (
                      <span
                        key={std}
                        className="px-3 py-1 text-[12px] font-semibold bg-[#253746] border border-white/15 text-[#527B94] rounded-[2px]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Managed Services */}
              <div className="p-8 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#172A35] mb-4">Managed Services</h3>
                  <ul className="space-y-4 mt-6 text-[15px] text-[#252A2E]">
                    {[
                      'Application managed services: L1, L2, L3 support',
                      'Cloud managed services: infrastructure, backup and recovery',
                      'DevSecOps: CI/CD, infrastructure as code, secure releases',
                      'Site reliability engineering and capacity planning',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#253746] mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#172A35]/10 text-[13.5px] text-[#687078]">
                  Single-point operational governance across application, cloud and security teams.
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. CONSULTING, GCC & OFFSHORE */}
      {showSection('consulting') && (
        <section className="py-20 bg-[#F5F7F8]">
          <div className="container-corporate">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  04 / Practice Category
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">
                Consulting, GCC &amp; Offshore
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-[4px] border border-[#172A35]/10">
                <h3 className="text-xl font-bold text-[#172A35] mb-4">Professional Consulting</h3>
                <ul className="space-y-2.5 text-[14.5px] text-[#252A2E]">
                  <li>• Roadmaps</li>
                  <li>• Operating models</li>
                  <li>• PMO</li>
                  <li>• Governance</li>
                </ul>
              </div>

              <div className="bg-[#253746] text-white p-8 rounded-[4px]">
                <h3 className="text-xl font-bold mb-4">GCC &amp; BOT Services</h3>
                <ul className="space-y-2.5 text-[14.5px] text-white/85 mb-6">
                  <li>• Build-Operate-Transfer</li>
                  <li>• Managed GCCs</li>
                </ul>
                <Link
                  to="/gcc-solutions"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#527B94] hover:underline"
                >
                  <span>Explore GCC Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white p-8 rounded-[4px] border border-[#172A35]/10">
                <h3 className="text-xl font-bold text-[#172A35] mb-4">Offshore Teams</h3>
                <ul className="space-y-2.5 text-[14.5px] text-[#252A2E]">
                  <li>• Dedicated teams</li>
                  <li>• Specialist staffing</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
