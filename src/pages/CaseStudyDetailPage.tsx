import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CASE_STUDIES, CONTACT_INFO } from '../data/sigmasoftData';

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const studyIndex = CASE_STUDIES.findIndex((cs) => cs.slug === slug);
  const study = studyIndex >= 0 ? CASE_STUDIES[studyIndex] : null;

  if (!study) {
    return <Navigate to="/track-record" replace />;
  }

  const nextStudy = CASE_STUDIES[(studyIndex + 1) % CASE_STUDIES.length];

  return (
    <div>
      <PageHeader
        eyebrow={`Case Study ${study.number} / ${study.category}`}
        title={study.title}
        subtitle={study.summary}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Track Record', path: '/track-record' },
          { label: study.shortTitle },
        ]}
      />

      {/* Business Challenge */}
      <section className="py-16 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                Business Challenge
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-[Manrope] font-medium text-[#172A35] leading-relaxed">
              {study.challenge}
            </p>
          </div>
        </div>
      </section>

      {/* Three-Column Structured Breakdown */}
      <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {study.columns.map((col, idx) => {
              const isFinal = idx === 2;
              return (
                <div
                  key={col.heading}
                  className={`p-8 rounded-[4px] border ${
                    isFinal
                      ? 'bg-[#172A35] text-white border-[#172A35]'
                      : 'bg-white text-[#252A2E] border-[#172A35]/10'
                  }`}
                >
                  <div
                    className={`text-[12px] font-bold uppercase tracking-wider pb-4 mb-5 border-b ${
                      isFinal
                        ? 'text-[#527B94] border-white/15'
                        : 'text-[#253746] border-[#172A35]/10'
                    }`}
                  >
                    {col.heading}
                  </div>
                  <ul className="space-y-4">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[15px] leading-relaxed">
                        <CheckCircle2
                          className={`w-4 h-4 mt-1 shrink-0 ${
                            isFinal ? 'text-[#527B94]' : 'text-[#253746]'
                          }`}
                        />
                        <span className={isFinal ? 'text-white/90' : 'text-[#252A2E]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10 p-8 rounded-[4px] bg-white border border-[#172A35]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-[#172A35]">Working on something similar?</h3>
              <p className="text-[14px] text-[#687078] mt-1">
                Write to {CONTACT_INFO.email} for the full case study or a reference call.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>Request Reference Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="py-12 bg-white">
        <div className="container-corporate flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/track-record"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Track Record</span>
          </Link>

          <Link
            to={nextStudy.route}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
          >
            <span>Next Case Study: {nextStudy.shortTitle}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
