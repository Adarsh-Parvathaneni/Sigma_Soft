import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  CASE_STUDIES,
  COMPANY_METRICS,
  GCC_STAGES,
  PRACTICE_AREAS,
} from '../data/sigmasoftData';

export function HomePage() {
  const heroMetrics = COMPANY_METRICS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#172A35] text-white pt-[130px] pb-20 md:pt-[160px] md:pb-28 overflow-hidden bg-architectural-grid">
        {/* Subtle geometric infrastructure graphic */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -right-24 top-12 w-[560px] h-[560px] opacity-[0.07]">
            <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
              <rect x="20" y="20" width="360" height="360" stroke="#FFFFFF" strokeWidth="1" />
              <rect x="70" y="70" width="260" height="260" stroke="#527B94" strokeWidth="1" />
              <path
                d="M270 110H135L210 200L135 290H270"
                stroke="#FFFFFF"
                strokeWidth="12"
                strokeLinecap="square"
              />
              <line x1="20" y1="200" x2="380" y2="200" stroke="#FFFFFF" strokeWidth="0.75" />
              <line x1="200" y1="20" x2="200" y2="380" stroke="#FFFFFF" strokeWidth="0.75" />
            </svg>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div className="container-corporate relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 mb-6">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#527B94]">
                  Enterprise Technology Consulting &amp; Engineering
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight text-white">
                Technology, Engineering and Offshore Delivery
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl font-normal">
                Your Agile &amp; Trusted Partner in Digital, Data, AI, and Global Transformation
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/capabilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold rounded-[4px] border border-white/25 text-white hover:bg-white/10 transition-colors"
                >
                  <span>Explore Our Capabilities</span>
                </Link>
              </div>
            </div>

            {/* Right Architectural Focal Panel */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="border border-white/15 bg-[#253746]/80 p-7 rounded-[4px] space-y-6">
                <div className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#527B94]">
                  Global Delivery Footprint
                </div>
                <div className="space-y-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="text-[13px] text-white/60">Founded</div>
                    <div className="text-[15px] font-semibold text-white mt-0.5">
                      2015 — United States
                    </div>
                  </div>
                  <div>
                    <div className="text-[13px] text-white/60">Global Capability Center</div>
                    <div className="text-[15px] font-semibold text-white mt-0.5">
                      Madhapur, Hyderabad, India
                    </div>
                  </div>
                  <div>
                    <div className="text-[13px] text-white/60">Strategic Partnerships</div>
                    <div className="text-[15px] font-semibold text-white mt-0.5">
                      Avalara, Zenious &amp; Endurance Security
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Credibility Metrics Strip */}
          <div className="mt-16 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {heroMetrics.map((metric) => (
              <div key={metric.value} className="flex items-baseline gap-4">
                <span className="font-[Manrope] text-4xl sm:text-[42px] font-bold text-[#527B94] tracking-tight">
                  {metric.value}
                </span>
                <span className="text-[14px] text-white/75 leading-snug">
                  {metric.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Company Overview */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Who We Are
                </span>
              </div>
              <h2 className="text-3xl sm:text-[34px] font-bold text-[#172A35] leading-tight">
                Eleven years of enterprise consulting and global engineering delivery.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[16px] text-[#252A2E] leading-relaxed">
              <p>
                SigmaSoft is a technology consulting and engineering company. Since 2015 we have
                worked with enterprises in healthcare, financial services, retail, telecom and the
                public sector on enterprise applications, data, cloud and product engineering.
              </p>
              <p className="text-[#687078]">
                Today we also deliver from our Global Development and Capability Center in Madhapur,
                Hyderabad, where we set up and run GCCs for clients under build-operate-transfer
                models. We are also an Avalara Certified Implementation Partner for e-invoicing.
              </p>
              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#172A35] hover:text-[#253746] border-b-2 border-[#527B94] pb-0.5"
                >
                  <span>About SigmaSoft</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/our-journey"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#172A35] hover:text-[#253746] border-b-2 border-transparent hover:border-[#527B94] pb-0.5 transition-colors"
                >
                  <span>Our Journey Since 2015</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Practice Areas Preview */}
      <section className="py-20 bg-[#F5F7F8]">
        <div className="container-corporate">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  What We Do
                </span>
              </div>
              <h2 className="text-3xl sm:text-[36px] font-bold text-[#172A35]">
                Three Practice Areas
              </h2>
            </div>
            <Link
              to="/what-we-do"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
            >
              <span>Explore all practice areas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRACTICE_AREAS.map((area, index) => {
              const isHighlighted = index === 1;
              return (
                <div
                  key={area.slug}
                  className={`p-8 rounded-[4px] border flex flex-col justify-between transition-colors ${
                    isHighlighted
                      ? 'bg-[#172A35] text-white border-[#172A35]'
                      : 'bg-white text-[#252A2E] border-[#172A35]/10'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[12px] font-bold tracking-widest mb-4 ${
                        isHighlighted ? 'text-[#527B94]' : 'text-[#687078]'
                      }`}
                    >
                      {area.number}
                    </div>
                    <h3
                      className={`text-2xl font-bold mb-3 ${
                        isHighlighted ? 'text-white' : 'text-[#172A35]'
                      }`}
                    >
                      {area.title}
                    </h3>
                    <p
                      className={`text-[14.5px] leading-relaxed mb-6 ${
                        isHighlighted ? 'text-white/75' : 'text-[#687078]'
                      }`}
                    >
                      {area.tagline}
                    </p>
                    <ul className="space-y-2.5 border-t pt-5 mb-8 border-current/10">
                      {area.services.map((svc) => (
                        <li key={svc.name} className="flex items-start gap-2.5 text-[14px]">
                          <CheckCircle2
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isHighlighted ? 'text-[#527B94]' : 'text-[#253746]'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-white/90' : 'text-[#252A2E]'}>
                            {svc.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={area.route}
                    className={`inline-flex items-center gap-2 text-[13.5px] font-semibold ${
                      isHighlighted
                        ? 'text-[#527B94] hover:text-white'
                        : 'text-[#172A35] hover:text-[#253746]'
                    }`}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship GCC Introduction */}
      <section className="py-20 bg-[#253746] text-white">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#527B94]">
                  Flagship Offering
                </span>
              </div>
              <h2 className="text-3xl sm:text-[36px] font-bold leading-tight">
                Build Your Global Capability Center in India with Confidence
              </h2>
              <p className="text-white/80 text-[15.5px] leading-relaxed">
                GCC-as-a-Service: A structured path from idea to ownership transfer. Delivered from
                our Global Development and Capability Center in Madhapur, Hyderabad.
              </p>
              <div className="pt-2">
                <Link
                  to="/gcc-solutions"
                  className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors"
                >
                  <span>Explore GCC Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-5 gap-3">
              {GCC_STAGES.map((stage) => (
                <Link
                  key={stage.slug}
                  to={stage.route}
                  className="p-4 rounded-[4px] bg-[#172A35] border border-white/10 hover:border-[#527B94] transition-colors flex flex-col justify-between min-h-[156px]"
                >
                  <div>
                    <div className="text-[12px] font-bold text-[#527B94]">{stage.number}</div>
                    <div className="text-[15px] font-bold text-white mt-2">{stage.title}</div>
                  </div>
                  <div className="text-[12px] text-white/70 mt-4 leading-snug">
                    {stage.shortDesc}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Case Studies Preview */}
      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#527B94]" />
                <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                  Track Record
                </span>
              </div>
              <h2 className="text-3xl sm:text-[36px] font-bold text-[#172A35]">
                Selected Client Work
              </h2>
            </div>
            <Link
              to="/track-record"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#172A35] hover:underline"
            >
              <span>View full track record</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                to={cs.route}
                className="group p-8 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] hover:bg-white hover:border-[#172A35]/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-[12px] font-bold tracking-wider text-[#253746] uppercase">
                      {cs.number} / {cs.category}
                    </span>
                    <span className="text-[12px] font-semibold px-2.5 py-1 rounded-[2px] bg-[#172A35] text-[#527B94]">
                      {cs.highlightMetric}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#172A35] group-hover:text-[#253746]">
                    {cs.shortTitle}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#687078] leading-relaxed">
                    {cs.summary}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#172A35]">
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
