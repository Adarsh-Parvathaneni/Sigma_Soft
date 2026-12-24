import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  EINVOICE_PROCESS,
  ENGAGEMENT_MODELS_GENERAL,
  PRACTICE_AREAS,
} from '../data/sigmasoftData';

export function PracticeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = PRACTICE_AREAS.find((p) => p.slug === slug);

  if (!area) {
    return <Navigate to="/what-we-do" replace />;
  }

  return (
    <div>
      <PageHeader
        eyebrow={`Practice Area ${area.number}`}
        title={area.title}
        subtitle={area.tagline}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'What We Do', path: '/what-we-do' },
          { label: area.title },
        ]}
      />

      {/* Services Breakdown */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {area.services.map((svc) => (
              <div
                key={svc.name}
                className="p-8 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-bold text-[#172A35] mb-3">{svc.name}</h2>
                  <p className="text-[15px] text-[#252A2E] leading-relaxed mb-6">
                    {svc.description}
                  </p>
                </div>

                <div className="space-y-4 pt-5 border-t border-[#172A35]/10">
                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#687078] mb-2">
                      Skills &amp; Focus
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {svc.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 text-[12px] font-medium bg-white border border-[#172A35]/10 text-[#172A35] rounded-[2px]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#687078] mb-2">
                      Typical Work
                    </div>
                    <ul className="space-y-1.5">
                      {svc.typicalWork.map((work) => (
                        <li
                          key={work}
                          className="flex items-center gap-2 text-[13.5px] text-[#252A2E]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#253746] shrink-0" />
                          <span>{work}</span>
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

      {/* Practice-specific supplementary sections from PPT */}
      {area.slug === 'e-invoice-compliance-erp' && (
        <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
          <div className="container-corporate">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Delivery Methodology
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">
                E-invoicing and tax compliance on your existing ERP
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EINVOICE_PROCESS.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#172A35] text-white p-7 rounded-[4px] border-t-4 border-[#527B94]"
                >
                  <div className="text-[12px] font-bold text-[#527B94] mb-3">{step.step}</div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-[14px] text-white/75 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {area.slug === 'consulting-gcc-offshore' && (
        <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
          <div className="container-corporate">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  How We Work
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">Engagement Models</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ENGAGEMENT_MODELS_GENERAL.map((model, idx) => {
                const isHighlight = idx === 3;
                return (
                  <div
                    key={model.title}
                    className={`p-7 rounded-[4px] border ${
                      isHighlight
                        ? 'bg-[#172A35] text-white border-[#172A35]'
                        : 'bg-white text-[#252A2E] border-[#172A35]/10'
                    }`}
                  >
                    <h3
                      className={`text-xl font-bold mb-4 ${
                        isHighlight ? 'text-white' : 'text-[#172A35]'
                      }`}
                    >
                      {model.title}
                    </h3>
                    <div className="space-y-3 text-[14px]">
                      <div>
                        <span
                          className={`font-semibold block ${
                            isHighlight ? 'text-[#527B94]' : 'text-[#253746]'
                          }`}
                        >
                          Suited for:
                        </span>
                        <span className={isHighlight ? 'text-white/80' : 'text-[#687078]'}>
                          {model.suitedFor}
                        </span>
                      </div>
                      <div>
                        <span
                          className={`font-semibold block ${
                            isHighlight ? 'text-[#527B94]' : 'text-[#253746]'
                          }`}
                        >
                          Output:
                        </span>
                        <span className={isHighlight ? 'text-white/80' : 'text-[#687078]'}>
                          {model.output}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <section className="py-14 bg-white">
        <div className="container-corporate flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/what-we-do"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to What We Do</span>
          </Link>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/capabilities"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] border border-[#172A35]/20 text-[#172A35] hover:bg-[#F5F7F8]"
            >
              <span>All Capabilities</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c]"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
