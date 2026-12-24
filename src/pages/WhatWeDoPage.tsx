import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PRACTICE_AREAS } from '../data/sigmasoftData';

export function WhatWeDoPage() {
  const [digital, einvoice, consulting] = PRACTICE_AREAS;

  return (
    <div>
      <PageHeader
        eyebrow="What We Do"
        title="What We Do"
        subtitle="Three specialized practice areas spanning digital engineering, regulatory e-invoicing, Global Capability Centers and enterprise operations."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'What We Do' }]}
      />

      {/* Practice 01: Digital, Cloud & AI — Split Editorial + 2x2 Grid */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div className="text-[13px] font-bold tracking-widest text-[#253746]">
                {digital.number}
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">{digital.title}</h2>
              <p className="text-[15.5px] text-[#687078] leading-relaxed">{digital.tagline}</p>
              <div className="pt-2">
                <Link
                  to={digital.route}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#172A35] text-white hover:bg-[#253746] transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {digital.services.map((svc, idx) => (
                <div
                  key={svc.name}
                  className={`p-7 rounded-[4px] border ${
                    idx === 3
                      ? 'bg-[#172A35] text-white border-[#172A35]'
                      : 'bg-[#F5F7F8] text-[#252A2E] border-[#172A35]/10'
                  }`}
                >
                  <h3
                    className={`text-lg font-bold mb-2 ${
                      idx === 3 ? 'text-white' : 'text-[#172A35]'
                    }`}
                  >
                    {svc.name}
                  </h3>
                  <p
                    className={`text-[14px] leading-relaxed ${
                      idx === 3 ? 'text-white/75' : 'text-[#687078]'
                    }`}
                  >
                    {svc.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practice 02: E-Invoice, Compliance & ERP — Dark Navy Horizontal Band */}
      <section className="py-20 bg-[#172A35] text-white border-b border-white/10">
        <div className="container-corporate">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-[13px] font-bold tracking-widest text-[#527B94] mb-3">
                {einvoice.number}
              </div>
              <h2 className="text-3xl font-bold text-white">{einvoice.title}</h2>
              <p className="mt-3 text-[15.5px] text-white/75 leading-relaxed">
                {einvoice.tagline}
              </p>
            </div>
            <Link
              to={einvoice.route}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {einvoice.services.map((svc) => (
              <div
                key={svc.name}
                className="p-6 rounded-[4px] bg-[#253746] border border-white/10"
              >
                <div className="w-8 h-[2px] bg-[#527B94] mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{svc.name}</h3>
                <p className="text-[14px] text-white/70 leading-relaxed">{svc.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice 03: Consulting, GCC & Offshore — Structured List + Cybersecurity Bar */}
      <section className="py-20 bg-[#F5F7F8]">
        <div className="container-corporate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-[13px] font-bold tracking-widest text-[#253746]">
                {consulting.number}
              </div>
              <h2 className="text-3xl font-bold text-[#172A35]">{consulting.title}</h2>
              <p className="text-[15.5px] text-[#687078] leading-relaxed">{consulting.tagline}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to={consulting.route}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] bg-[#172A35] text-white hover:bg-[#253746] transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/gcc-solutions"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-semibold rounded-[4px] border border-[#172A35]/20 text-[#172A35] bg-white hover:bg-[#F5F7F8] transition-colors"
                >
                  <span>GCC Solutions</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#172A35]/10 rounded-[4px] divide-y divide-[#172A35]/10">
              {consulting.services.map((svc) => (
                <div
                  key={svc.name}
                  className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#172A35] flex items-center gap-2">
                      {svc.name === 'Cybersecurity' && (
                        <ShieldCheck className="w-4 h-4 text-[#253746]" />
                      )}
                      <span>{svc.name}</span>
                    </h3>
                    <p className="text-[14px] text-[#687078] mt-1">{svc.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
