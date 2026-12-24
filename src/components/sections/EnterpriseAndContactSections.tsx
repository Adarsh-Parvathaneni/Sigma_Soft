import {
  Award,
  Building,
  Code2,
  Compass,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Mail,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Truck,
  UserCheck,
} from 'lucide-react';
import {
  CONTACT_INFO,
  DIFFERENTIATORS,
  INDUSTRIES,
  LEADERSHIP_TEAM,
  STRATEGIC_PARTNERS,
  TECHNOLOGY_PARTNERS,
} from '../../data/sigmasoftData';

const INDUSTRY_ICONS = [
  HeartPulse,
  Landmark,
  ShoppingBag,
  Factory,
  Truck,
  Code2,
  GraduationCap,
  Building,
];

const DIFFERENTIATOR_ICONS = [
  Compass,
  Layers,
  Award,
  ShieldCheck,
  UserCheck,
  TrendingUp,
];

function MicrosoftMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 21 21" aria-hidden="true" className="shrink-0">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  );
}

/* 08. INDUSTRIES — Dark Navy */
export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="py-20 md:py-24 bg-[#071B2A] text-[#F7FAFC] border-b border-[#1C3B4E]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
              Industries
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">
            Industries We Serve
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = INDUSTRY_ICONS[idx] ?? Building;

            return (
              <div
                key={industry.name}
                className="group p-7 rounded-2xl border border-[#1C3B4E] bg-[#102C40] hover:border-[#00C8C8] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between min-h-[210px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#00C8C8]/12 text-[#00C8C8] flex items-center justify-center group-hover:bg-[#00C8C8]/20 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[12px] font-bold text-[#7E909E]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#F7FAFC] leading-snug mb-2">
                    {industry.name}
                  </h3>

                  <p className="text-[13.5px] text-[#7E909E] leading-relaxed">
                    {industry.supportedNote}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 09. LEADERSHIP — Light Background */
export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-20 md:py-24 bg-[#F3F7F9] border-b border-[#DCE5EA]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />

            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              Leadership
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">
            Leadership Team
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEADERSHIP_TEAM.map((leader) => (
            <div
              key={leader.name}
              className="p-7 rounded-2xl border border-[#DCE5EA] bg-white shadow-xs hover:border-[#00C8C8] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#071B2A] text-[#F7FAFC] flex items-center justify-center font-[Manrope] font-bold text-lg tracking-wide border-2 border-[#00C8C8] shrink-0">
                    {leader.initials}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[#172A38]">
                      {leader.name}
                    </h3>

                    <div className="text-[13px] font-semibold text-[#00AFAF]">
                      {leader.position}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DCE5EA] space-y-2.5">
                  {leader.experience && (
                    <p className="text-[13.5px] text-[#7E909E] leading-relaxed">
                      {leader.experience}
                    </p>
                  )}

                  <p className="text-[14px] font-medium text-[#172A38] leading-relaxed">
                    {leader.responsibilities}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 rounded-xl bg-[#071B2A] border border-[#1C3B4E] text-[#F7FAFC]">
          <p className="text-[15px] font-[Manrope] font-medium text-[#F7FAFC]/90">
            Supported by practice leads in AI, cloud, .NET and Java, and by our partners Avalara,
            Zenious and Endurance Security.
          </p>
        </div>
      </div>
    </section>
  );
}

/* 10. OUR PARTNERS — Light Background */
export function PartnersSection() {
  return (
    <section
      id="partners"
      className="py-20 md:py-24 bg-white border-b border-[#DCE5EA]"
    >
      <div className="container-corporate space-y-14">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />

            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              Partners
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">
            Strategic &amp; Technology Partnerships
          </h2>
        </div>

        {/* Section A: Strategic Partners */}

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-[#172A38]">
            Strategic Partners
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STRATEGIC_PARTNERS.map((partner, idx) => {
              const isPrimary = idx === 0;

              return (
                <div
                  key={partner.name}
                  className={`p-7 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between ${
                    isPrimary
                      ? 'bg-[#071B2A] text-[#F7FAFC] border-[#1C3B4E] hover:border-[#00C8C8]'
                      : 'bg-[#F3F7F9] text-[#172A38] border-[#DCE5EA] hover:border-[#00C8C8]'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[11.5px] font-semibold uppercase tracking-wider mb-2 ${
                        isPrimary ? 'text-[#00C8C8]' : 'text-[#00AFAF]'
                      }`}
                    >
                      {partner.category}
                    </div>

                    <h4
                      className={`text-2xl font-bold mb-3 ${
                        isPrimary ? 'text-[#F7FAFC]' : 'text-[#172A38]'
                      }`}
                    >
                      {partner.name}
                    </h4>

                    <p
                      className={`text-[14.5px] leading-relaxed mb-4 ${
                        isPrimary ? 'text-[#F7FAFC]/80' : 'text-[#7E909E]'
                      }`}
                    >
                      {partner.description}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t space-y-2 text-[13.5px] ${
                      isPrimary ? 'border-[#1C3B4E]' : 'border-[#DCE5EA]'
                    }`}
                  >
                    <div>
                      <strong
                        className={isPrimary ? 'text-[#F7FAFC]' : 'text-[#172A38]'}
                      >
                        SigmaSoft’s role:{' '}
                      </strong>

                      <span
                        className={isPrimary ? 'text-[#F7FAFC]/80' : 'text-[#172A38]/85'}
                      >
                        {partner.role}
                      </span>
                    </div>

                    {partner.extra && (
                      <p className="text-[13px] text-[#7E909E] leading-relaxed">
                        {partner.extra}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-5 rounded-xl bg-[#F3F7F9] border-l-4 border-[#00C8C8]">
            <p className="text-[15px] font-medium text-[#172A38]">
              SigmaSoft remains the single point of contact for the client across partner
              engagements.
            </p>
          </div>
        </div>

        {/* Section B: Technology Partnerships */}

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-[#172A38]">
              Technology Partnerships
            </h3>

            <p className="text-[14.5px] text-[#7E909E] mt-1">
              SigmaSoft works with leading technology platforms to deliver enterprise applications,
              cloud solutions and actionable analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {TECHNOLOGY_PARTNERS.map((tech, idx) => (
              <div
                key={tech.name}
                className={`lg:col-span-2 bg-[#F3F7F9] p-6 rounded-xl border border-[#DCE5EA] hover:border-[#00C8C8] transition-all duration-200 ${
                  idx === 3
                    ? 'lg:col-start-2'
                    : idx === 4
                      ? 'lg:col-start-4'
                      : ''
                }`}
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  {tech.name === 'Microsoft' && <MicrosoftMark />}

                  <h4 className="text-lg font-bold text-[#172A38]">
                    {tech.name}
                  </h4>
                </div>

                <p className="text-[14px] text-[#7E909E] leading-relaxed">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 11. WHY SIGMASOFT — Dark Navy */
export function WhySigmaSoftSection() {
  return (
    <section
      id="why-sigmasoft"
      className="py-20 md:py-24 bg-[#0B2233] text-[#F7FAFC] border-b border-[#1C3B4E]"
    >
      <div className="container-corporate">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />

            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
              Why SigmaSoft
            </span>
          </div>

          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">
            Why Clients Work With Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIATORS.map((item, idx) => {
            const Icon = DIFFERENTIATOR_ICONS[idx] ?? Compass;

            return (
              <div
                key={item.number}
                className="group p-8 rounded-2xl bg-[#102C40] border border-[#1C3B4E] hover:border-[#00C8C8] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#00C8C8]/12 text-[#00C8C8] flex items-center justify-center group-hover:bg-[#00C8C8]/20 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-[12px] font-semibold tracking-[0.14em] text-[#7E909E]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#F7FAFC] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[14.5px] text-[#F7FAFC]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 12. CONTACT — Minimal Email CTA */
export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#071B2A] text-[#F7FAFC] border-t border-[#1C3B4E]"
    >
      <div className="container-corporate">

        {/* Contact Heading */}

        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />

            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#00C8C8]">
              Contact
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#F7FAFC] tracking-tight">
            Get in touch
          </h2>

          <p className="mt-5 text-lg text-[#8FA3B2] leading-relaxed max-w-2xl">
            Have a project in mind or looking to explore a partnership? We&apos;d be glad to hear
            from you.
          </p>
        </div>

        {/* Email CTA */}

        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="group flex items-center justify-between gap-6 w-full p-7 md:p-9 rounded-2xl border border-[#1C3B4E] bg-[#102C40] hover:border-[#00C8C8] hover:bg-[#12364A] transition-all duration-300"
        >
          <div className="flex items-center gap-5 min-w-0">
            <div className="w-14 h-14 shrink-0 rounded-xl bg-[#00C8C8]/10 text-[#00C8C8] flex items-center justify-center group-hover:bg-[#00C8C8]/20 transition-colors">
              <Mail className="w-6 h-6" />
            </div>

            <div className="min-w-0">
              <p className="text-sm text-[#8FA3B2] mb-1">
                Email us
              </p>

              <p className="text-base sm:text-lg md:text-xl font-semibold text-[#F7FAFC] break-all">
                {CONTACT_INFO.email}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-full bg-[#00C8C8] text-[#071B2A] font-semibold text-sm group-hover:bg-[#35DEDE] transition-colors">
            Send Email
            <Mail className="w-4 h-4" />
          </div>
        </a>

      </div>
    </section>
  );
}