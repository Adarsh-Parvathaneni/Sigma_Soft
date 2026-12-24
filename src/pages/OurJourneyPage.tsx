import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { JOURNEY_MILESTONES } from '../data/sigmasoftData';

export function OurJourneyPage() {
  const [selectedId, setSelectedId] = useState<string>(JOURNEY_MILESTONES[0].id);
  const selectedMilestone =
    JOURNEY_MILESTONES.find((m) => m.id === selectedId) ?? JOURNEY_MILESTONES[0];

  return (
    <div>
      <PageHeader
        eyebrow="Our History"
        title="Our Journey Since 2015"
        subtitle="From US enterprise IT consulting to building Global Capability Centers and opening our delivery center in Madhapur, Hyderabad."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Our Journey' }]}
      />

      <section className="py-20 bg-white">
        <div className="container-corporate">
          {/* Desktop Interactive Horizontal Timeline */}
          <div className="hidden lg:block">
            <div className="relative mb-10">
              {/* Connecting Horizontal Line */}
              <div
                className="absolute top-6 left-0 right-0 h-[2px] bg-[#172A35]/15"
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
                      className="text-left group focus:outline-none"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`w-12 h-12 rounded-[4px] flex items-center justify-center font-[Manrope] font-bold text-[14px] border transition-all ${
                            isActive
                              ? 'bg-[#172A35] text-[#527B94] border-[#172A35] shadow-md'
                              : 'bg-white text-[#172A35] border-[#172A35]/20 group-hover:border-[#172A35]'
                          }`}
                        >
                          0{index + 1}
                        </span>
                      </div>
                      <div
                        className={`text-[12px] font-bold uppercase tracking-wider mb-1 ${
                          isActive ? 'text-[#253746]' : 'text-[#687078]'
                        }`}
                      >
                        {milestone.period}
                      </div>
                      <div
                        className={`text-[15px] font-bold leading-snug transition-colors ${
                          isActive
                            ? 'text-[#172A35]'
                            : 'text-[#252A2E]/75 group-hover:text-[#172A35]'
                        }`}
                      >
                        {milestone.title}
                      </div>
                      <div
                        className={`mt-3 h-[3px] transition-all ${
                          isActive ? 'bg-[#527B94] w-full' : 'bg-transparent w-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Milestone Detail Panel */}
            <div className="p-10 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10">
              <div className="grid grid-cols-12 gap-8 items-start">
                <div className="col-span-5">
                  <div className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#253746] mb-2">
                    {selectedMilestone.period}
                  </div>
                  <h2 className="text-3xl font-bold text-[#172A35] mb-4">
                    {selectedMilestone.title}
                  </h2>
                  <p className="text-[16px] text-[#252A2E] leading-relaxed">
                    {selectedMilestone.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedMilestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-[12px] font-semibold bg-white border border-[#172A35]/10 text-[#172A35] rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-span-7 border-l border-[#172A35]/10 pl-8 space-y-4">
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#687078]">
                    Key Highlights
                  </div>
                  <ul className="space-y-3">
                    {selectedMilestone.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-[15px] text-[#252A2E] leading-relaxed"
                      >
                        <span className="w-2 h-2 bg-[#527B94] mt-2 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Vertical Interactive Timeline */}
          <div className="lg:hidden space-y-4">
            {JOURNEY_MILESTONES.map((milestone) => {
              const isOpen = milestone.id === selectedId;
              return (
                <div
                  key={milestone.id}
                  className="border border-[#172A35]/10 rounded-[4px] bg-white overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(isOpen ? '' : milestone.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 bg-[#F5F7F8]"
                  >
                    <div>
                      <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#253746]">
                        {milestone.period}
                      </div>
                      <div className="text-lg font-bold text-[#172A35] mt-0.5">
                        {milestone.title}
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#172A35] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="p-5 space-y-4 border-t border-[#172A35]/10">
                      <p className="text-[14.5px] text-[#252A2E] leading-relaxed">
                        {milestone.summary}
                      </p>
                      <ul className="space-y-2.5">
                        {milestone.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-[14px] text-[#687078]"
                          >
                            <span className="w-1.5 h-1.5 bg-[#527B94] mt-2 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Closing Statement */}
          <div className="mt-14 p-8 sm:p-10 rounded-[4px] bg-[#172A35] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-lg sm:text-xl font-[Manrope] font-medium leading-relaxed max-w-3xl">
              Eleven years of consulting and delivery for enterprise clients in the US, now with
              our own delivery center in Hyderabad.
            </p>
            <Link
              to="/track-record"
              className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>View Track Record</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
