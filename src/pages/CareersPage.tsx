import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  Users,
  ChevronRight,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/sigmasoftData';

const JOB_OPENINGS = [
  {
    id: '01',
    title: 'Software Engineer',
    department: 'Engineering',
    location: 'Hyderabad, India',
    experience: '2–5 Years',
    type: 'Full Time',
    description:
      'Develop and maintain enterprise applications using modern software engineering technologies. Work with cross-functional teams to deliver scalable solutions.',
    skills: ['Java', '.NET', 'React', 'SQL'],
  },
  {
    id: '02',
    title: 'AI / Machine Learning Engineer',
    department: 'Artificial Intelligence',
    location: 'Hyderabad, India',
    experience: '2–4 Years',
    type: 'Full Time',
    description:
      'Design and implement AI-driven solutions, machine learning models and intelligent applications for enterprise use cases.',
    skills: ['Python', 'Machine Learning', 'LLMs', 'Data Science'],
  },
  {
    id: '03',
    title: 'Cloud Engineer',
    department: 'Cloud & Infrastructure',
    location: 'Hyderabad, India',
    experience: '3–5 Years',
    type: 'Full Time',
    description:
      'Build, deploy and maintain cloud infrastructure while supporting enterprise cloud migration and modernization initiatives.',
    skills: ['Azure', 'AWS', 'DevOps', 'Docker'],
  },
  {
    id: '04',
    title: 'Data Engineer',
    department: 'Data & Analytics',
    location: 'Hyderabad, India',
    experience: '2–5 Years',
    type: 'Full Time',
    description:
      'Develop data pipelines, manage enterprise data platforms and support analytics initiatives across business environments.',
    skills: ['Python', 'SQL', 'ETL', 'Power BI'],
  },
  {
    id: '05',
    title: 'QA Automation Engineer',
    department: 'Quality Engineering',
    location: 'Hyderabad, India',
    experience: '2–4 Years',
    type: 'Full Time',
    description:
      'Design automated testing frameworks, execute test strategies and ensure the reliability of enterprise software applications.',
    skills: ['Selenium', 'Java', 'API Testing', 'Automation'],
  },
];

export function CareersPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* HERO SECTION */}

      <section className="relative pt-36 pb-24 bg-[#071B2A] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
          <div className="absolute right-0 top-0 w-[600px] h-[600px] border border-white rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute right-20 top-20 w-[400px] h-[400px] border border-white rounded-full" />
        </div>

        <div className="container-corporate relative z-10">

          <div className="flex items-center gap-2 mb-6 text-[12px] text-[#8FA3B2]">
            <span>Company</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#00C8C8]">Careers</span>
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 bg-[#00C8C8]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#00C8C8]">
                Careers at SigmaSoft
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              Build your future.
              <br />
              <span className="text-[#00C8C8]">
                Make an impact.
              </span>
            </h1>

            <p className="mt-7 text-lg md:text-xl text-[#A7B7C2] leading-relaxed max-w-2xl">
              Join a team working at the intersection of technology,
              engineering and enterprise transformation. Explore
              opportunities to grow, innovate and make a difference.
            </p>

            <a
              href="#openings"
              className="inline-flex items-center gap-3 mt-9 px-7 py-4 rounded-lg bg-[#00C8C8] text-[#071B2A] font-semibold text-sm hover:bg-[#35DEDE] transition-all duration-200"
            >
              Explore Opportunities
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

        </div>
      </section>

      {/* WHY JOIN US */}

      <section className="py-20 md:py-24 bg-[#F3F7F9]">
        <div className="container-corporate">

          <div className="max-w-3xl mb-12">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#00AFAF]">
              Life at SigmaSoft
            </span>

            <h2 className="text-3xl md:text-[38px] font-bold text-[#172A38] mt-3">
              Grow with meaningful work
            </h2>

            <p className="mt-4 text-[#7E909E] text-[15px] leading-relaxed">
              Be part of teams solving real enterprise challenges
              through technology, collaboration and continuous learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {[
              {
                icon: BriefcaseBusiness,
                title: 'Meaningful Projects',
                description:
                  'Work on enterprise engineering, cloud, data and AI initiatives.',
              },
              {
                icon: Users,
                title: 'Collaborative Teams',
                description:
                  'Work alongside experienced professionals and multidisciplinary teams.',
              },
              {
                icon: Clock3,
                title: 'Professional Growth',
                description:
                  'Build technical expertise and develop your career across emerging technologies.',
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="p-8 bg-white rounded-xl border border-[#DCE5EA] hover:border-[#00C8C8] transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00C8C8]/10 text-[#00AFAF] flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-[#172A38] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-[14px] text-[#7E909E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* CURRENT OPENINGS */}

      <section
        id="openings"
        className="py-20 md:py-24 bg-white"
      >
        <div className="container-corporate">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">

            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#00AFAF]">
                Join Our Team
              </span>

              <h2 className="text-3xl md:text-[38px] font-bold text-[#172A38] mt-3">
                Current Opportunities
              </h2>

              <p className="mt-3 text-[15px] text-[#7E909E]">
                Explore available positions and find where you can contribute.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#7E909E]">
              <BriefcaseBusiness className="w-4 h-4 text-[#00AFAF]" />
              {JOB_OPENINGS.length} Open Positions
            </div>

          </div>

          <div className="space-y-5">

            {JOB_OPENINGS.map((job) => (

              <div
                key={job.id}
                className="group p-7 md:p-9 rounded-xl border border-[#DCE5EA] hover:border-[#00C8C8] transition-all duration-200"
              >

                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-7">

                  <div className="flex-1">

                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[12px] font-bold text-[#00AFAF]">
                        {job.id}
                      </span>

                      <span className="text-[12px] font-semibold uppercase tracking-wider text-[#7E909E]">
                        {job.department}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-[#172A38] group-hover:text-[#00AFAF] transition-colors">
                      {job.title}
                    </h3>

                    <p className="mt-4 text-[14px] text-[#7E909E] leading-relaxed max-w-3xl">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-[12px] font-medium text-[#526B7A] bg-[#F3F7F9] rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-[13px] text-[#7E909E]">

                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#00AFAF]" />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-2">
                        <BriefcaseBusiness className="w-4 h-4 text-[#00AFAF]" />
                        {job.type}
                      </span>

                      <span className="flex items-center gap-2">
                        <Clock3 className="w-4 h-4 text-[#00AFAF]" />
                        {job.experience}
                      </span>

                    </div>

                  </div>

                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      `Application for ${job.title}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#071B2A] text-white text-sm font-semibold hover:bg-[#00AFAF] transition-all duration-200 whitespace-nowrap"
                  >
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </a>

                </div>

              </div>

            ))}

          </div>

          <p className="mt-6 text-xs text-[#7E909E]">
            Note: The positions displayed are sample listings for demonstration purposes.
            Actual vacancies and requirements will be updated here.
          </p>

        </div>
      </section>

      {/* GENERAL APPLICATION */}

      <section className="py-20 bg-[#071B2A] text-white">
        <div className="container-corporate">

          <div className="max-w-3xl mx-auto text-center">

            <div className="w-14 h-14 rounded-xl bg-[#00C8C8]/10 text-[#00C8C8] flex items-center justify-center mx-auto mb-6">
              <Users className="w-7 h-7" />
            </div>

            <h2 className="text-3xl md:text-4xl font-bold">
              Don't see the right opportunity?
            </h2>

            <p className="mt-5 text-[#A7B7C2] leading-relaxed">
              We're always interested in connecting with talented
              professionals. Share your profile with us and we can
              consider you for relevant future opportunities.
            </p>

            <a
              href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                'General Career Application'
              )}`}
              className="inline-flex items-center gap-3 mt-8 px-7 py-4 rounded-lg bg-[#00C8C8] text-[#071B2A] font-semibold text-sm hover:bg-[#35DEDE] transition-colors"
            >
              Send Your Resume
              <ArrowRight className="w-4 h-4" />
            </a>

          </div>

        </div>
      </section>

    </div>
  );
}
export function CareersSection() {
  return (
    <section className="py-20 md:py-24 bg-[#F3F7F9] border-b border-[#DCE5EA]">
      <div className="container-corporate">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">

          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#00AFAF]">
              Careers at SigmaSoft
            </span>

            <h2 className="text-3xl md:text-[40px] font-bold text-[#172A38] mt-3">
              Build your future with us.
            </h2>

            <p className="mt-4 text-[15px] text-[#7E909E] leading-relaxed">
              Explore opportunities to work on enterprise technology,
              engineering and digital transformation initiatives.
              Take the next step in your professional journey with SigmaSoft.
            </p>
          </div>

          <a
            href="/careers"
            className="shrink-0 inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#071B2A] text-white font-semibold text-sm hover:bg-[#00AFAF] transition-all duration-200"
          >
            Explore Careers
            <ArrowRight className="w-4 h-4" />
          </a>

        </div>
      </div>
    </section>
  );
}