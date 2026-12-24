import { Link } from 'react-router-dom';
import { ArrowRight, Target, Compass } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

const CORE_VALUES = [
  {
    number: '01',
    name: 'Customer Success',
    description: 'Measuring our engagements by client business outcomes and operational value.',
  },
  {
    number: '02',
    name: 'Innovation',
    description: 'Applying practical engineering, data, cloud and AI capabilities to enterprise challenges.',
  },
  {
    number: '03',
    name: 'Excellence',
    description: 'Maintaining disciplined governance, SLAs and high retention across global teams.',
  },
  {
    number: '04',
    name: 'Integrity',
    description: 'Operating with transparency, clear IP ownership and single-point accountability.',
  },
  {
    number: '05',
    name: 'Collaboration',
    description: 'Working as an extension of client organizations and alongside strategic technology partners.',
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Us"
        title="About SigmaSoft"
        subtitle="Technology consulting, engineering and Global Capability Center delivery since 2015."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
      />

      {/* Section 1: Who We Are */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl font-bold text-[#172A35] leading-tight">
                Enterprise technology consulting &amp; global delivery
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6 text-[16.5px] leading-relaxed text-[#252A2E]">
              <p>
                SigmaSoft is a technology consulting and engineering company. Since 2015 we have
                worked with enterprises in healthcare, financial services, retail, telecom and the
                public sector on enterprise applications, data, cloud and product engineering.
              </p>
              <p>
                Today we also deliver from our Global Development and Capability Center in Madhapur,
                Hyderabad, where we set up and run GCCs for clients under build-operate-transfer
                models.
              </p>
              <div className="p-6 bg-[#F5F7F8] border-l-4 border-[#527B94] rounded-r-[4px]">
                <p className="font-medium text-[#172A35]">
                  SigmaSoft is an Avalara Certified Implementation Partner for e-invoicing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Vision and Mission */}
      <section className="py-20 bg-[#F5F7F8] border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-[#172A35] text-white p-10 rounded-[4px] flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[#527B94] mb-6">
                  <Compass className="w-5 h-5" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                    Vision
                  </span>
                </div>
                <p className="text-2xl sm:text-[26px] font-[Manrope] font-semibold leading-snug text-white">
                  To be a long-term partner for enterprises on business transformation, offshore
                  delivery and technology-led growth.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-white/10 text-[13px] text-white/60">
                Long-term enterprise partnerships
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white text-[#172A35] p-10 rounded-[4px] border border-[#172A35]/10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[#253746] mb-6">
                  <Target className="w-5 h-5 text-[#527B94]" />
                  <span className="text-[12px] font-semibold uppercase tracking-[0.14em]">
                    Mission
                  </span>
                </div>
                <p className="text-2xl sm:text-[26px] font-[Manrope] font-semibold leading-snug text-[#172A35]">
                  To help organizations get measurable value from consulting, engineering, data,
                  AI and global talent.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#172A35]/10 text-[13px] text-[#687078]">
                Measurable value across engineering &amp; talent
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Values */}
      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                Our Principles
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#172A35]">Core Values</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_VALUES.map((val) => (
              <div
                key={val.name}
                className="p-6 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] flex flex-col justify-between"
              >
                <div>
                  <div className="text-[12px] font-bold text-[#253746] mb-4 pb-2 border-b border-[#172A35]/10">
                    {val.number}
                  </div>
                  <h3 className="text-lg font-bold text-[#172A35] mb-2">{val.name}</h3>
                  <p className="text-[13.5px] text-[#687078] leading-relaxed">{val.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-[#172A35]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px] text-[#687078]">
              Explore how our experience since 2015 shaped our Hyderabad Global Capability Center.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/our-journey"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#172A35] text-white hover:bg-[#253746] transition-colors"
              >
                <span>Our Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/leadership"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] border border-[#172A35]/20 text-[#172A35] hover:bg-[#F5F7F8] transition-colors"
              >
                <span>Leadership Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
