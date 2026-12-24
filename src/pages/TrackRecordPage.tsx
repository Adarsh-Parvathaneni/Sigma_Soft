import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CASE_STUDIES, COMPANY_METRICS, CONTACT_INFO } from '../data/sigmasoftData';

export function TrackRecordPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Track Record"
        title="SigmaSoft in Numbers"
        subtitle="Measurable outcomes across enterprise consulting, Build-Operate-Transfer programs, product engineering and AI delivery."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Track Record' }]}
      />

      {/* Metrics Grid */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {COMPANY_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="pb-8 border-b-2 border-[#172A35]/15 flex flex-col justify-between"
              >
                <div className="font-[Manrope] text-5xl sm:text-[54px] font-bold text-[#172A35] tracking-tight leading-none">
                  {metric.value}
                </div>
                <p className="mt-4 text-[15px] text-[#687078] leading-relaxed">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Client Work */}
      <section className="py-20 bg-[#F5F7F8]">
        <div className="container-corporate">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                Case Studies
              </span>
            </div>
            <h2 className="text-3xl sm:text-[36px] font-bold text-[#172A35]">
              Selected Client Work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                to={cs.route}
                className="group bg-white p-8 rounded-[4px] border border-[#172A35]/10 hover:border-[#172A35]/35 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#687078]">
                      {cs.number} — {cs.category}
                    </span>
                    <span className="text-[12px] font-semibold px-2.5 py-1 bg-[#F5F7F8] text-[#172A35] border border-[#172A35]/10 rounded-[2px]">
                      {cs.highlightMetric}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#172A35] group-hover:text-[#253746]">
                    {cs.shortTitle}
                  </h3>
                  <p className="mt-3 text-[15px] text-[#687078] leading-relaxed">{cs.summary}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#172A35]/10 flex items-center justify-between text-[13.5px] font-semibold text-[#172A35]">
                  <span>View Full Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>

          {/* Direct Reference Callout from Slide 13 */}
          <div className="mt-10 p-8 rounded-[4px] bg-[#172A35] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white">Working on something similar?</h3>
              <p className="mt-1.5 text-[14.5px] text-white/75">
                Write to {CONTACT_INFO.email} for the full case study or a reference call.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
