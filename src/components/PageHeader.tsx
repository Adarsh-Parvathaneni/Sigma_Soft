import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  dark?: boolean;
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  dark = true,
}: PageHeaderProps) {
  return (
    <section
      className={`pt-[120px] pb-14 md:pb-20 border-b ${
        dark
          ? 'bg-[#172A35] text-white border-white/10 bg-architectural-grid'
          : 'bg-[#F5F7F8] text-[#172A35] border-[#172A35]/10 bg-architectural-grid-light'
      }`}
    >
      <div className="container-corporate">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[12.5px]">
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 ${dark ? 'text-white/40' : 'text-[#687078]'}`}
                  />
                )}
                {crumb.path ? (
                  <Link
                    to={crumb.path}
                    className={`hover:underline ${
                      dark ? 'text-white/70 hover:text-white' : 'text-[#687078] hover:text-[#172A35]'
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={dark ? 'text-[#527B94]' : 'text-[#172A35] font-medium'}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2.5 mb-3">
          <span className="w-2 h-2 bg-[#527B94] inline-block" aria-hidden="true" />
          <span
            className={`text-[12px] font-semibold uppercase tracking-[0.14em] ${
              dark ? 'text-[#527B94]' : 'text-[#253746]'
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p
            className={`mt-5 text-base sm:text-lg leading-relaxed max-w-3xl ${
              dark ? 'text-white/80' : 'text-[#252A2E]/85'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
