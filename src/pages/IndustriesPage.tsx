import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INDUSTRIES } from '../data/sigmasoftData';

export function IndustriesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Industries"
        title="Industries We Serve"
        subtitle="Eight industries served across enterprise applications, data, cloud, compliance, product engineering and Global Capability Centers."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Industries' }]}
      />

      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.name}
                className="p-7 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] hover:bg-white hover:border-[#172A35]/30 transition-all flex flex-col justify-between min-h-[210px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[12px] font-bold text-[#253746]">
                      0{idx + 1}
                    </span>
                    <span className="w-6 h-[2px] bg-[#527B94]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#172A35] leading-snug mb-3">
                    {industry.name}
                  </h2>
                  <p className="text-[13.5px] text-[#687078] leading-relaxed">
                    {industry.supportedNote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 p-8 rounded-[4px] bg-[#172A35] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Explore Selected Client Work</h3>
              <p className="mt-1 text-[14.5px] text-white/75">
                Review our case studies across healthcare, fintech, mobility and AI automation.
              </p>
            </div>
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
