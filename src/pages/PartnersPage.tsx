import { PageHeader } from '../components/PageHeader';
import { STRATEGIC_PARTNERS, TECHNOLOGY_PARTNERS } from '../data/sigmasoftData';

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

export function PartnersPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Partners"
        title="Strategic & Technology Partnerships"
        subtitle="SigmaSoft works with certified strategic partners and leading enterprise technology platforms, remaining the single point of contact for our clients."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Our Partners' }]}
      />

      {/* Section A: Strategic Partners */}
      <section className="py-20 bg-white border-b border-[#172A35]/10">
        <div className="container-corporate">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                Section A
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#172A35]">Strategic Partners</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STRATEGIC_PARTNERS.map((partner, idx) => {
              const isPrimary = idx === 0;
              return (
                <div
                  key={partner.name}
                  className={`p-8 rounded-[4px] border flex flex-col justify-between ${
                    isPrimary
                      ? 'bg-[#172A35] text-white border-[#172A35]'
                      : 'bg-[#F5F7F8] text-[#252A2E] border-[#172A35]/10'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[12px] font-semibold uppercase tracking-wider mb-3 ${
                        isPrimary ? 'text-[#527B94]' : 'text-[#253746]'
                      }`}
                    >
                      {partner.category}
                    </div>
                    <h3
                      className={`text-2xl font-bold mb-4 ${
                        isPrimary ? 'text-white' : 'text-[#172A35]'
                      }`}
                    >
                      {partner.name}
                    </h3>
                    <p
                      className={`text-[15px] leading-relaxed mb-5 ${
                        isPrimary ? 'text-white/80' : 'text-[#687078]'
                      }`}
                    >
                      {partner.description}
                    </p>
                  </div>

                  <div
                    className={`pt-5 border-t space-y-3 ${
                      isPrimary ? 'border-white/15' : 'border-[#172A35]/10'
                    }`}
                  >
                    <div className="text-[14px] leading-relaxed">
                      <span
                        className={`font-semibold ${
                          isPrimary ? 'text-white' : 'text-[#172A35]'
                        }`}
                      >
                        SigmaSoft’s role:{' '}
                      </span>
                      <span className={isPrimary ? 'text-white/80' : 'text-[#252A2E]'}>
                        {partner.role}
                      </span>
                    </div>
                    {partner.extra && (
                      <p className="text-[13.5px] text-white/75 leading-relaxed">
                        {partner.extra}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 p-6 rounded-[4px] bg-[#F5F7F8] border-l-4 border-[#527B94]">
            <p className="text-[15.5px] font-medium text-[#172A35]">
              SigmaSoft remains the single point of contact for the client across partner
              engagements.
            </p>
          </div>
        </div>
      </section>

      {/* Section B: Technology Partnerships */}
      <section className="py-20 bg-[#F5F7F8]">
        <div className="container-corporate">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#527B94]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#253746]">
                Section B
              </span>
            </div>
            <h2 className="text-3xl font-bold text-[#172A35]">Technology Partnerships</h2>
            <p className="mt-3 text-[15.5px] text-[#687078]">
              SigmaSoft works with leading technology platforms to deliver enterprise applications,
              cloud solutions and actionable analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGY_PARTNERS.map((tech) => (
              <div
                key={tech.name}
                className="bg-white p-8 rounded-[4px] border border-[#172A35]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    {tech.name === 'Microsoft' && <MicrosoftMark />}
                    <h3 className="text-xl font-bold text-[#172A35]">{tech.name}</h3>
                  </div>
                  <p className="text-[14.5px] text-[#687078] leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
