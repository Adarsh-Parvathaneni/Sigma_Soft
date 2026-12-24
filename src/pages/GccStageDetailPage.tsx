import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { GCC_ENGAGEMENT_MODELS, GCC_FOCUS_AREAS, GCC_STAGES } from '../data/sigmasoftData';

export function GccStageDetailPage() {
  const { stageSlug } = useParams<{ stageSlug: string }>();
  const stageIndex = GCC_STAGES.findIndex((s) => s.slug === stageSlug);
  const stage = stageIndex >= 0 ? GCC_STAGES[stageIndex] : null;

  if (!stage) {
    return <Navigate to="/gcc-solutions" replace />;
  }

  const prevStage = stageIndex > 0 ? GCC_STAGES[stageIndex - 1] : null;
  const nextStage = stageIndex < GCC_STAGES.length - 1 ? GCC_STAGES[stageIndex + 1] : null;

  return (
    <div>
      <PageHeader
        eyebrow={`GCC Solutions — Stage ${stage.number}`}
        title={stage.fullTitle}
        subtitle={stage.shortDesc}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'GCC Solutions', path: '/gcc-solutions' },
          { label: stage.fullTitle },
        ]}
      />

      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Stage Overview
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">{stage.title}</h2>
              <p className="text-[16px] text-[#252A2E] leading-relaxed">{stage.overview}</p>
              <div className="p-5 bg-[#F5F7F8] border-l-4 border-[#527B94] rounded-r-[4px] text-[14px] text-[#071B38]">
                Delivered from our Global Development and Capability Center in Madhapur, Hyderabad.
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl font-bold text-[#172A35]">Scope &amp; Deliverables</h3>
              <ul className="space-y-3">
                {stage.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-5 rounded-[4px] bg-[#F5F7F8] border border-[#172A35]/10 text-[15px] text-[#252A2E]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#253746] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas & Engagement Models Context */}
      <section className="py-16 bg-[#F5F7F8] border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[4px] border border-[#172A35]/10">
              <h3 className="text-lg font-bold text-[#172A35] mb-4">Supported Focus Areas</h3>
              <div className="flex flex-wrap gap-2">
                {GCC_FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 text-[13px] font-medium bg-[#F5F7F8] border border-[#172A35]/10 text-[#172A35] rounded-[2px]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[4px] border border-[#172A35]/10">
              <h3 className="text-lg font-bold text-[#172A35] mb-4">Available Engagement Models</h3>
              <ul className="space-y-2 text-[14px] text-[#252A2E]">
                {GCC_ENGAGEMENT_MODELS.map((m) => (
                  <li key={m.name} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#527B94]" />
                    <span className="font-medium">{m.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stage Navigation */}
      <section className="py-12 bg-white">
        <div className="container-corporate flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/gcc-solutions"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All GCC Solutions</span>
            </Link>
            {prevStage && (
              <Link
                to={prevStage.route}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold border border-[#172A35]/15 rounded-[4px] text-[#172A35] hover:bg-[#F5F7F8]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Previous: {prevStage.title}</span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {nextStage && (
              <Link
                to={nextStage.route}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold bg-[#172A35] text-white rounded-[4px] hover:bg-[#253746]"
              >
                <span>Next: {nextStage.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold bg-[#527B94] text-white rounded-[4px] hover:bg-[#43667c]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
