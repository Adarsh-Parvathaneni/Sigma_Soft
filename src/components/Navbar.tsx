import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Menu, X, Languages } from 'lucide-react';
import { SigmaLogo } from './SigmaLogo';

interface NavDropdownItem {
  label: string;
  targetId: string;
  description: string;
  path?: string;
}

interface TopNavItem {
  label: string;
  targetId: string;
  children?: NavDropdownItem[];
  path?: string;
}

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية' },
  { code: 'fr', label: 'French', nativeLabel: 'Français' },
];

const ALL_SECTION_IDS = [
  'home',
  'about',
  'our-journey',
  'track-record',
  'what-we-do',
  'gcc-solutions',
  'capabilities',
  'industries',
  'leadership',
  'partners',
  'why-sigmasoft',
  'contact',
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { t, i18n } = useTranslation();

  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);

  const closeTimeoutRef = useRef<number | null>(null);
  const languageRef = useRef<HTMLDivElement>(null);

  const currentLanguage = i18n.resolvedLanguage || i18n.language || 'en';

  const currentLanguageOption =
    LANGUAGE_OPTIONS.find((lang) => lang.code === currentLanguage) ||
    LANGUAGE_OPTIONS[0];

  const isRTL = currentLanguage === 'ar';

  // Navigation items
  const NAV_ITEMS: TopNavItem[] = [
    {
      label: t('nav.home'),
      targetId: 'home',
      path: '/',
    },
    {
      label: t('nav.company'),
      targetId: 'about',
      children: [
        {
          label: t('nav.about'),
          targetId: 'about',
          description: t('nav.aboutDescription'),
        },
        {
          label: t('nav.journey'),
          targetId: 'our-journey',
          description: t('nav.journeyDescription'),
        },
        {
          label: t('nav.trackRecord'),
          targetId: 'track-record',
          description: t('nav.trackRecordDescription'),
        },
        {
          label: t('nav.whySigmaSoft'),
          targetId: 'why-sigmasoft',
          description: t('nav.whySigmaSoftDescription'),
        },
        {
          label: t('nav.careers'),
          targetId: 'careers',
          path: '/careers',
          description: t('nav.careersDescription'),
        },
      ],
    },
    {
      label: t('nav.services'),
      targetId: 'what-we-do',
      children: [
        {
          label: t('nav.whatWeDo'),
          targetId: 'what-we-do',
          description: t('nav.whatWeDoDescription'),
        },
        {
          label: t('nav.capabilities'),
          targetId: 'capabilities',
          description: t('nav.capabilitiesDescription'),
        },
        {
          label: t('nav.partners'),
          targetId: 'partners',
          description: t('nav.partnersDescription'),
        },
      ],
    },
    {
      label: t('nav.gcc'),
      targetId: 'gcc-solutions',
    },
    {
      label: t('nav.industries'),
      targetId: 'industries',
    },
    {
      label: t('nav.leadership'),
      targetId: 'leadership',
    },
  ];

  // Track active sections on homepage
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    ALL_SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setLanguageOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Change website language
  const changeLanguage = async (languageCode: string) => {
    await i18n.changeLanguage(languageCode);

    document.documentElement.lang = languageCode;
    document.documentElement.dir =
      languageCode === 'ar' ? 'rtl' : 'ltr';

    localStorage.setItem('sigmasoft-language', languageCode);

    setLanguageOpen(false);
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);
  };

  // Navigate to homepage sections
  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);

    if (location.pathname !== '/') {
      navigate(`/#${id}`);

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 150);

      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  // Navigate to dedicated pages
  const navigateToPage = (path: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileExpanded(null);

    navigate(path);

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const isNavItemActive = (item: TopNavItem) => {
    if (item.path && location.pathname === item.path) {
      return true;
    }

    if (item.children) {
      return item.children.some((child) =>
        child.path
          ? location.pathname === child.path
          : location.pathname === '/' &&
            child.targetId === activeSection
      );
    }

    return location.pathname === '/' && activeSection === item.targetId;
  };

  const handleNavigation = (path?: string, targetId?: string) => {
    if (path) {
      navigateToPage(path);
    } else if (targetId) {
      scrollToSection(targetId);
    }
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[#071B2A]/95 backdrop-blur-md border-b border-[#1C3B4E] text-[#F7FAFC]"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="container-corporate">
        <div className="flex items-center justify-between h-[68px] gap-4">

          {/* LOGO */}
          <button
            type="button"
            onClick={() => navigateToPage('/')}
            className="shrink-0 focus:outline-none"
            aria-label="SigmaSoft Home"
          >
            <SigmaLogo variant="light" />
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children?.length);

              return (
                <div
                  key={item.targetId}
                  className="relative"
                  onMouseEnter={() =>
                    hasChildren && handleMouseEnter(item.label)
                  }
                  onMouseLeave={() =>
                    hasChildren && handleMouseLeave()
                  }
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleNavigation(item.path, item.targetId)
                    }
                    className={`inline-flex items-center gap-1 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors relative cursor-pointer ${
                      active
                        ? 'text-[#00C8C8] font-semibold'
                        : 'text-[#F7FAFC]/85 hover:text-[#F7FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>

                    {hasChildren && (
                      <ChevronDown className="w-3.5 h-3.5 opacity-75" />
                    )}

                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00C8C8]" />
                    )}
                  </button>

                  {/* DESKTOP DROPDOWN */}
                  {hasChildren && openDropdown === item.label && (
                    <div
                      className={`absolute top-full pt-2 w-72 z-50 ${
                        isRTL ? 'right-0' : 'left-0'
                      }`}
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-[#0B2233] border border-[#1C3B4E] shadow-2xl rounded-xl py-2 overflow-hidden">
                        {item.children!.map((child) => {
                          const childActive = child.path
                            ? location.pathname === child.path
                            : location.pathname === '/' &&
                              activeSection === child.targetId;

                          return (
                            <button
                              key={child.targetId}
                              type="button"
                              onClick={() =>
                                handleNavigation(
                                  child.path,
                                  child.targetId
                                )
                              }
                              className={`w-full text-start block px-4 py-2.5 transition-colors border-s-2 cursor-pointer ${
                                childActive
                                  ? 'border-[#00C8C8] bg-[#102C40] text-[#F7FAFC]'
                                  : 'border-transparent hover:bg-[#102C40]/60 text-[#F7FAFC]/90'
                              }`}
                            >
                              <div className="text-[13px] font-semibold text-white">
                                {child.label}
                              </div>

                              <div className="text-[11.5px] text-white/60 mt-0.5 leading-snug">
                                {child.description}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 shrink-0">

            {/* LANGUAGE SELECTOR */}
            <div className="relative" ref={languageRef}>
              <button
                type="button"
                onClick={() => setLanguageOpen(!languageOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#315064] text-[#F7FAFC] hover:border-[#00C8C8] hover:text-[#00C8C8] transition-all text-[13px] font-medium"
                aria-label={t('language.select')}
                aria-expanded={languageOpen}
              >
                <Languages className="w-4 h-4" />

                <span>{currentLanguageOption.code.toUpperCase()}</span>

                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    languageOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {languageOpen && (
                <div className="absolute top-full mt-2 right-0 w-44 bg-[#0B2233] border border-[#1C3B4E] rounded-xl shadow-2xl overflow-hidden py-2 z-[60]">
                  <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-white/40 font-semibold">
                    {t('language.select')}
                  </div>

                  {LANGUAGE_OPTIONS.map((language) => (
                    <button
                      key={language.code}
                      type="button"
                      onClick={() => changeLanguage(language.code)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 text-[13px] transition-colors ${
                        currentLanguage === language.code
                          ? 'bg-[#102C40] text-[#00C8C8] font-semibold'
                          : 'text-white/85 hover:bg-[#102C40]'
                      }`}
                    >
                      <span>{language.nativeLabel}</span>

                      {currentLanguage === language.code && (
                        <span className="text-[#00C8C8]">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CONTACT BUTTON */}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A] hover:bg-[#00AFAF] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              {t('nav.contact')}
            </button>

            {/* MOBILE TOGGLE */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-[4px] text-white hover:bg-white/10 transition-colors"
              aria-label={t('nav.toggleMenu')}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#253746] border-t border-white/10 text-white max-h-[calc(100vh-68px)] overflow-y-auto shadow-xl">
          <div className="container-corporate py-4 space-y-1">

            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;
              const active = isNavItemActive(item);

              return (
                <div
                  key={item.targetId}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        if (hasChildren) {
                          setMobileExpanded(
                            expanded ? null : item.label
                          );
                        } else {
                          handleNavigation(item.path, item.targetId);
                        }
                      }}
                      className={`flex-1 text-start py-3 text-[14px] font-medium ${
                        active
                          ? 'text-[#00C8C8] font-semibold'
                          : 'text-white'
                      }`}
                    >
                      {item.label}
                    </button>

                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(
                            expanded ? null : item.label
                          )
                        }
                        className="p-2 text-white/70 hover:text-white"
                        aria-label={t('nav.expand', { item: item.label })}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            expanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* MOBILE DROPDOWN */}
                  {hasChildren && expanded && (
                    <div className="ps-4 pb-3 space-y-1.5 border-s-2 border-[#00C8C8] ms-1 mb-2">
                      {item.children!.map((child) => (
                        <button
                          key={child.targetId}
                          type="button"
                          onClick={() =>
                            handleNavigation(
                              child.path,
                              child.targetId
                            )
                          }
                          className="block w-full text-start py-1.5 text-[13px] text-white/80 hover:text-[#00C8C8] transition-colors"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* MOBILE LANGUAGE SELECTOR */}
            <div className="pt-4 pb-3 border-b border-white/10">
              <p className="text-[11px] uppercase tracking-wider text-white/50 mb-3">
                {t('language.select')}
              </p>

              <div className="grid grid-cols-2 gap-2">
                {LANGUAGE_OPTIONS.map((language) => (
                  <button
                    key={language.code}
                    type="button"
                    onClick={() => changeLanguage(language.code)}
                    className={`px-3 py-2.5 rounded-lg border text-[13px] text-start transition-colors ${
                      currentLanguage === language.code
                        ? 'border-[#00C8C8] bg-[#00C8C8]/10 text-[#00C8C8]'
                        : 'border-white/15 text-white/80 hover:border-white/40'
                    }`}
                  >
                    {language.nativeLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* MOBILE CONTACT BUTTON */}
            <div className="pt-4 pb-2">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center w-full px-4 py-3 text-[14px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A]"
              >
                {t('nav.contact')}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}