import { Mail, Phone, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SigmaLogo } from './SigmaLogo';
import { CONTACT_INFO } from '../data/sigmasoftData';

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

export function Footer() {
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const companyLinks = [
    { label: t('footer.links.about'), id: 'about' },
    { label: t('footer.links.journey'), id: 'our-journey' },
    { label: t('footer.links.trackRecord'), id: 'track-record' },
    { label: t('footer.links.leadership'), id: 'leadership' },
    { label: t('footer.links.partners'), id: 'partners' },
    { label: t('footer.links.whySigmaSoft'), id: 'why-sigmasoft' },
  ];

  const serviceLinks = [
    { label: t('footer.links.whatWeDo'), id: 'what-we-do' },
    { label: t('footer.links.gcc'), id: 'gcc-solutions' },
    { label: t('footer.links.capabilities'), id: 'capabilities' },
    { label: t('footer.links.industries'), id: 'industries' },
    { label: t('footer.links.contact'), id: 'contact' },
  ];

  return (
    <footer className="bg-[#071B2A] text-[#F7FAFC] border-t border-[#1C3B4E]">
      <div className="container-corporate py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">

          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="inline-block"
            >
              <SigmaLogo variant="light" size="footer" />
            </a>

            <p className="text-[14px] text-white/75 leading-relaxed max-w-sm">
              {t('footer.description')}
            </p>

            <p className="text-[12.5px] text-[#00C8C8] font-medium">
              {CONTACT_INFO.location}
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
              {t('footer.company')}
            </h3>

            <ul className="space-y-2.5 text-[13.5px] text-white/80">
              {companyLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-[#527B94] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
              {t('footer.services')}
            </h3>

            <ul className="space-y-2.5 text-[13.5px] text-white/80">
              {serviceLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-[#527B94] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-wider text-white/50">
              {t('footer.contact')}
            </h3>

            <div className="text-[13.5px] text-white/85 space-y-2.5">
              <div className="font-semibold text-white">
                {CONTACT_INFO.name}, {CONTACT_INFO.title}
              </div>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2 text-white/75 hover:text-[#527B94] transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#527B94]" />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2 text-white/75 hover:text-[#527B94] transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#527B94]" />
                <span>{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/75 hover:text-[#527B94] transition-colors"
              >
                <LinkedInIcon />
                <span>{CONTACT_INFO.linkedin}</span>
              </a>

              <a
                href={CONTACT_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/75 hover:text-[#527B94] transition-colors"
              >
                <Globe className="w-4 h-4 shrink-0 text-[#527B94]" />
                <span>{CONTACT_INFO.website}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-white/55">
          <div>
            &copy; {new Date().getFullYear()} SigmaSoft. {t('footer.rights')}
          </div>

          <div>{t('footer.tagline')}</div>
        </div>
      </div>
    </footer>
  );
}