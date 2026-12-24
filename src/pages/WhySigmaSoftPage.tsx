import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DIFFERENTIATORS } from '../data/sigmasoftData';

export function WhySigmaSoftPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Why SigmaSoft"
        title="Why Clients Work With Us"
        subtitle="A consulting-first approach, proven Build-Operate-Transfer execution, and single-point accountability across engineering and partner delivery."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Why SigmaSoft' }]}
      />

      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="divide-y divide-[#172A35]/10 border-t border-b border-[#172A35]/10">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.number}
                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-2 flex items-center gap-3">
                  <span className="font-[Manrope] text-2xl font-bold text-[#253746]">
                    {item.number}
                  </span>
                  <span className="w-6 h-[2px] bg-[#527B94]" />
                </div>
                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-bold text-[#172A35]">{item.title}</h2>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-[16.5px] text-[#252A2E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 p-8 sm:p-10 rounded-[4px] bg-[#172A35] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Ready to discuss your next initiative?</h3>
              <p className="mt-2 text-[15px] text-white/75">
                Start with advisory work or a dedicated engineering team, and scale at your pace.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>Let’s Talk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
