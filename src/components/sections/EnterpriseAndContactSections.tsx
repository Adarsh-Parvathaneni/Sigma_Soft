import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Award,
  Building,
  Code2,
  Compass,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Mail,
  MapPin,
  Phone,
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

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="shrink-0 text-[#00C8C8]"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/* 08. INDUSTRIES — Dark Navy (#071B2A) with #102C40 Cards & Turquoise Icons */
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
                    <span className="text-[12px] font-bold text-[#7E909E]">0{idx + 1}</span>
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

/* 09. LEADERSHIP — Light Background (#F3F7F9) */
export function LeadershipSection() {
  return (
    <section id="leadership" className="py-20 md:py-24 bg-[#F3F7F9] border-b border-[#DCE5EA]">
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00AFAF]">
              Leadership
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#172A38]">Leadership Team</h2>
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
                    <h3 className="text-lg font-bold text-[#172A38]">{leader.name}</h3>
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

/* 10. OUR PARTNERS — Light Background (#FFFFFF) */
export function PartnersSection() {
  return (
    <section id="partners" className="py-20 md:py-24 bg-white border-b border-[#DCE5EA]">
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
          <h3 className="text-xl font-bold text-[#172A38]">Strategic Partners</h3>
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
                      <strong className={isPrimary ? 'text-[#F7FAFC]' : 'text-[#172A38]'}>
                        SigmaSoft’s role:{' '}
                      </strong>
                      <span className={isPrimary ? 'text-[#F7FAFC]/80' : 'text-[#172A38]/85'}>
                        {partner.role}
                      </span>
                    </div>
                    {partner.extra && (
                      <p className="text-[13px] text-[#7E909E] leading-relaxed">{partner.extra}</p>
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
            <h3 className="text-xl font-bold text-[#172A38]">Technology Partnerships</h3>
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
/* 11. WHY SIGMASOFT — Dark Navy (#0B2233) with 6-Card Layout (2 cols md, 3 cols lg) */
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

/* 12. CONTACT — Deep Navy (#071B2A) with Prominent Turquoise CTA */
export function ContactSection() {
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    company: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full Name is required.';
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = 'Business Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!form.company.trim()) nextErrors.company = 'Company is required.';
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    setAttemptedSubmit(Object.keys(nextErrors).length === 0);
  };

  return (
    <section id="contact" className="py-20 md:py-24 bg-[#071B2A] text-[#F7FAFC]">
      <div className="container-corporate">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-xs bg-[#00C8C8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8]">
              Contact
            </span>
          </div>
          <h2 className="text-3xl sm:text-[38px] font-bold text-[#F7FAFC]">Let&apos;s Talk</h2>
          <p className="mt-3 text-[16px] text-[#7E909E]">
            Planning an AI initiative, modernizing enterprise systems, or setting up a Global
            Capability Center in India? We would be glad to talk it through.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-[#102C40] border border-[#1C3B4E] space-y-6">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00C8C8] mb-1.5">
                  Primary Contact
                </div>
                <h3 className="text-2xl font-bold text-[#F7FAFC]">{CONTACT_INFO.name}</h3>
                <p className="text-[14.5px] text-[#7E909E] mt-0.5">{CONTACT_INFO.title}</p>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#1C3B4E] text-[14.5px]">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-[#F7FAFC]/85 hover:text-[#00C8C8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00C8C8] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 text-[#F7FAFC]/85 hover:text-[#00C8C8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00C8C8] shrink-0" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F7FAFC]/85 hover:text-[#00C8C8] transition-colors"
                >
                  <LinkedInIcon />
                  <span>{CONTACT_INFO.linkedin}</span>
                </a>
                <a
                  href={CONTACT_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#F7FAFC]/85 hover:text-[#00C8C8] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#00C8C8] shrink-0" />
                  <span>{CONTACT_INFO.website}</span>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#0B2233] border border-[#1C3B4E] flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#00C8C8] shrink-0 mt-0.5" />
              <div>
                <div className="text-[13px] font-bold text-[#F7FAFC]">India Delivery Center</div>
                <p className="text-[14px] text-[#7E909E] mt-1">{CONTACT_INFO.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-[#102C40] border border-[#1C3B4E]">
              <div className="mb-6 p-4 rounded-xl bg-[#0B2233] border border-[#1C3B4E] flex items-start gap-3 text-[13px] text-[#F7FAFC]/85">
                <AlertCircle className="w-4 h-4 text-[#00C8C8] shrink-0 mt-0.5" />
                <span>
                  <strong>Note:</strong> This form validates your input locally and requires a
                  backend endpoint before production. For immediate inquiries, email{' '}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-semibold text-[#00C8C8] underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  .
                </span>
              </div>

              {attemptedSubmit && (
                <div className="mb-6 p-4 rounded-xl bg-[#071B2A] border border-[#00C8C8]/50 text-[#F7FAFC] text-[13.5px] space-y-2">
                  <div className="font-semibold text-[#00C8C8]">
                    Validation passed — backend not configured
                  </div>
                  <p className="text-[#F7FAFC]/80">
                    No backend submission endpoint is connected. You can send these details via
                    your email client:
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `[${form.company}] ${form.subject}`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.fullName}\nBusiness Email: ${form.businessEmail}\nCompany: ${form.company}\n\n${form.message}`
                    )}`}
                    className="inline-flex items-center px-4 py-2 text-[13px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A]"
                  >
                    Open in Email Client
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[13px] font-semibold text-[#F7FAFC] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-[#0B2233] text-[#F7FAFC] border border-[#1C3B4E] rounded-lg focus:outline-none focus:border-[#00C8C8]"
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] text-red-400">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="businessEmail"
                      className="block text-[13px] font-semibold text-[#F7FAFC] mb-1"
                    >
                      Business Email *
                    </label>
                    <input
                      id="businessEmail"
                      type="email"
                      value={form.businessEmail}
                      onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-[#0B2233] text-[#F7FAFC] border border-[#1C3B4E] rounded-lg focus:outline-none focus:border-[#00C8C8]"
                      placeholder="name@company.com"
                    />
                    {errors.businessEmail && (
                      <p className="mt-1 text-[12px] text-red-400">{errors.businessEmail}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[13px] font-semibold text-[#F7FAFC] mb-1"
                    >
                      Company *
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-[#0B2233] text-[#F7FAFC] border border-[#1C3B4E] rounded-lg focus:outline-none focus:border-[#00C8C8]"
                      placeholder="Organization name"
                    />
                    {errors.company && (
                      <p className="mt-1 text-[12px] text-red-400">{errors.company}</p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-[13px] font-semibold text-[#F7FAFC] mb-1"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-[14px] bg-[#0B2233] text-[#F7FAFC] border border-[#1C3B4E] rounded-lg focus:outline-none focus:border-[#00C8C8]"
                      placeholder="GCC Setup / AI / E-Invoicing"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[12px] text-red-400">{errors.subject}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-semibold text-[#F7FAFC] mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-[14px] bg-[#0B2233] text-[#F7FAFC] border border-[#1C3B4E] rounded-lg focus:outline-none focus:border-[#00C8C8]"
                    placeholder="Tell us about your initiative, timeline or GCC goals..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] text-red-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 text-[14px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A] hover:bg-[#00AFAF] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  Validate &amp; Prepare Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}