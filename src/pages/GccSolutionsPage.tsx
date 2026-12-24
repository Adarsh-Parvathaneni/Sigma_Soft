import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MapPin, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  GCC_ENGAGEMENT_MODELS,
  GCC_FOCUS_AREAS,
  GCC_STAGES,
} from '../data/sigmasoftData';

export function GccSolutionsPage() {
  const [activeStageSlug, setActiveStageSlug] = useState<string>(GCC_STAGES[0].slug);
  const [expandedModel, setExpandedModel] = useState<string>(GCC_ENGAGEMENT_MODELS[0].name);

  const activeStage = GCC_STAGES.find((s) => s.slug === activeStageSlug) ?? GCC_STAGES[0];

  return (
    <div>
      <PageHeader
        eyebrow="Flagship Offering"
        title="Build Your Global Capability Center in India with Confidence"
        subtitle="GCC-as-a-Service: A structured path from idea to ownership transfer."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'GCC Solutions' }]}
      />

      {/* Interactive Five-Stage Approach */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                GCC-as-a-Service Lifecycle
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#172A35]">
              Five-Stage GCC Delivery Model
            </h2>
            <p className="mt-3 text-[15.5px] text-[#687078]">
              Select any stage below to inspect the scope and deliverables, or open its dedicated
              detail page.
            </p>
          </div>

          {/* Interactive 5-Stage Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            {GCC_STAGES.map((stage, idx) => {
              const isSelected = stage.slug === activeStageSlug;
              const isTealStyle = idx % 2 === 1;
              return (
                <button
                  key={stage.slug}
                  type="button"
                  onClick={() => setActiveStageSlug(stage.slug)}
                  className={`text-left p-6 rounded-[4px] border transition-all flex flex-col justify-between min-h-[168px] ${
                    isSelected
                      ? 'bg-[#172A35] text-white border-[#527B94] ring-2 ring-[#527B94]/40'
                      : isTealStyle
                      ? 'bg-[#253746] text-white/90 border-[#253746] hover:border-[#527B94]'
                      : 'bg-[#F5F7F8] text-[#172A35] border-[#172A35]/15 hover:border-[#172A35]'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[12px] font-bold tracking-wider mb-2 ${
                        isSelected || isTealStyle ? 'text-[#527B94]' : 'text-[#253746]'
                      }`}
                    >
                      {stage.number}
                    </div>
                    <div className="text-lg font-bold leading-snug">{stage.title}</div>
                  </div>
                  <div
                    className={`text-[12.5px] mt-4 leading-snug ${
                      isSelected || isTealStyle ? 'text-white/75' : 'text-[#687078]'
                    }`}
                  >
                    {stage.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Explanation */}
          <div className="p-8 sm:p-10 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="text-[12px] font-bold uppercase tracking-wider text-[#253746]">
                  Stage {activeStage.number}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#172A35]">
                  {activeStage.fullTitle}
                </h3>
                <p className="text-[15.5px] text-[#252A2E] leading-relaxed">
                  {activeStage.overview}
                </p>
                <div className="pt-2">
                  <Link
                    to={activeStage.route}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#172A35] text-white hover:bg-[#253746] transition-colors"
                  >
                    <span>Open {activeStage.title} Detail Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 lg:border-l border-[#172A35]/10 lg:pl-8">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#687078] mb-4">
                  Key Activities &amp; Deliverables
                </div>
                <ul className="space-y-3">
                  {activeStage.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] text-[#252A2E] bg-white p-4 rounded-[4px] border border-[#172A35]/10"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#253746] mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models (Expandable Sections) */}
      <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Flexible Structures
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">GCC Engagement Models</h2>
              <p className="text-[15.5px] text-[#687078] leading-relaxed">
                Choose the operating structure that matches your timeline, governance preferences
                and long-term ownership goals.
              </p>

              {/* Focus Areas */}
              <div className="pt-4">
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#253746] mb-3">
                  GCC Focus Areas
                </div>
                <div className="flex flex-wrap gap-2">
                  {GCC_FOCUS_AREAS.map((area) => (
                    <span
                      key={area}
                      className="px-3.5 py-2 text-[13px] font-semibold bg-white border border-[#172A35]/10 text-[#172A35] rounded-[4px]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {GCC_ENGAGEMENT_MODELS.map((model) => {
                const isOpen = expandedModel === model.name;
                return (
                  <div
                    key={model.name}
                    className="bg-white border border-[#172A35]/10 rounded-[4px] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedModel(isOpen ? '' : model.name)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-[#F5F7F8]/60 transition-colors"
                    >
                      <div>
                        <h3 className="text-lg font-bold text-[#172A35]">{model.name}</h3>
                        <p className="text-[14px] text-[#687078] mt-1">{model.summary}</p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#172A35] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-2 border-t border-[#172A35]/10 text-[14.5px] text-[#252A2E] leading-relaxed bg-[#F5F7F8]/40">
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

      {/* Delivery Location & Subpages Directory */}
      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="p-8 sm:p-10 rounded-[4px] bg-[#172A35] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-14">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#527B94] shrink-0 mt-1" />
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wider text-[#527B94]">
                  Delivery Location
                </div>
                <p className="text-xl sm:text-2xl font-[Manrope] font-semibold mt-1">
                  Delivered from our Global Development and Capability Center in Madhapur,
                  Hyderabad.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>Discuss Your GCC</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <h3 className="text-xl font-bold text-[#172A35] mb-6">
            Explore GCC Stage Detail Pages
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GCC_STAGES.map((stage) => (
              <Link
                key={stage.slug}
                to={stage.route}
                className="p-5 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] hover:bg-white hover:border-[#172A35]/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11.5px] font-bold text-[#253746] mb-1">
                    {stage.number}
                  </div>
                  <div className="text-[15px] font-bold text-[#172A35]">{stage.fullTitle}</div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#172A35]">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
