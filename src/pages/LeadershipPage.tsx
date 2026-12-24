import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { LEADERSHIP_TEAM } from '../data/sigmasoftData';

export function LeadershipPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Leadership"
        title="Leadership Team"
        subtitle="Experienced technology and delivery leaders guiding client engagements, Global Capability Centers and strategic partnerships."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Leadership' }]}
      />

      <section className="py-20 bg-white">
        <div className="container-corporate">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP_TEAM.map((leader) => (
              <div
                key={leader.name}
                className="p-8 rounded-[4px] border border-[#172A35]/10 bg-[#F5F7F8] flex flex-col justify-between"
              >
                <div>
                  {/* Consistent Monogram Portrait Placeholder */}
                  <div className="w-16 h-16 rounded-full bg-[#172A35] text-white flex items-center justify-center font-[Manrope] font-bold text-xl tracking-wide mb-6 border-2 border-[#527B94]">
                    {leader.initials}
                  </div>

                  <h2 className="text-xl font-bold text-[#172A35]">{leader.name}</h2>
                  <div className="text-[13.5px] font-semibold text-[#253746] mt-1">
                    {leader.position}
                  </div>

                  <div className="mt-5 pt-5 border-t border-[#172A35]/10 space-y-3">
                    {leader.experience && (
                      <p className="text-[14px] text-[#687078] leading-relaxed">
                        {leader.experience}
                      </p>
                    )}
                    <p className="text-[14.5px] font-medium text-[#252A2E] leading-relaxed">
                      {leader.responsibilities}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Support & Partner Statement */}
          <div className="mt-12 p-8 rounded-[4px] bg-[#172A35] text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-[16px] font-[Manrope] font-medium text-white/90 max-w-3xl">
              Supported by practice leads in AI, cloud, .NET and Java, and by our partners Avalara,
              Zenious and Endurance Security.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold rounded-[4px] bg-[#527B94] text-white hover:bg-[#43667c] transition-colors shrink-0"
            >
              <span>Connect With Leadership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
