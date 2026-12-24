import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SigmaLogo } from './SigmaLogo';

interface NavDropdownItem {
  label: string;
  targetId: string;
  description: string;
}

interface TopNavItem {
  label: string;
  targetId: string;
  children?: NavDropdownItem[];
}

const NAV_ITEMS: TopNavItem[] = [
  { label: 'Home', targetId: 'home' },
  {
    label: 'Company',
    targetId: 'about',
    children: [
      { label: 'About Us', targetId: 'about', description: 'Who we are, vision, mission & values' },
      { label: 'Our Journey', targetId: 'our-journey', description: 'Our evolution since 2015' },
      { label: 'Track Record', targetId: 'track-record', description: 'Metrics & selected client work' },
      { label: 'Why SigmaSoft', targetId: 'why-sigmasoft', description: 'Six core differentiators' },
    ],
  },
  {
    label: 'Services',
    targetId: 'what-we-do',
    children: [
      { label: 'What We Do', targetId: 'what-we-do', description: 'Three core practice areas' },
      { label: 'Our Capabilities', targetId: 'capabilities', description: 'Engineering, cloud, AI, ERP & security' },
      { label: 'Our Partners', targetId: 'partners', description: 'Strategic & technology partnerships' },
    ],
  },
  { label: 'GCC Solutions', targetId: 'gcc-solutions' },
  { label: 'Industries', targetId: 'industries' },
  { label: 'Leadership', targetId: 'leadership' },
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
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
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
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
    setOpenDropdown(null);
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
    if (item.children) {
      return item.children.some((c) => c.targetId === activeSection);
    }
    return activeSection === item.targetId;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#071B2A]/95 backdrop-blur-md border-b border-[#1C3B4E] text-[#F7FAFC]">
      <div className="container-corporate">
        <div className="flex items-center justify-between h-[68px] gap-4">
          {/* LEFT: SigmaSoft Logo & Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="shrink-0 focus:outline-none"
          >
            <SigmaLogo variant="light" />
          </a>

          {/* CENTRE: 6 Primary Navigation Items */}
          <nav
            className="hidden lg:flex items-center gap-6 xl:gap-8"
            aria-label="Primary Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && handleMouseEnter(item.label)}
                  onMouseLeave={() => hasChildren && handleMouseLeave()}
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.targetId)}
                    className={`inline-flex items-center gap-1 py-2 text-[13.5px] font-medium whitespace-nowrap transition-colors relative cursor-pointer ${
                      active ? 'text-[#00C8C8] font-semibold' : 'text-[#F7FAFC]/85 hover:text-[#F7FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {hasChildren && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
                    {active && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00C8C8]"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {hasChildren && openDropdown === item.label && (
                    <div
                      className="absolute left-0 top-full pt-2 w-72 z-50"
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="bg-[#0B2233] border border-[#1C3B4E] shadow-2xl rounded-xl py-2 overflow-hidden">
                        {item.children!.map((child) => {
                          const childActive = activeSection === child.targetId;
                          return (
                            <button
                              key={child.targetId}
                              type="button"
                              onClick={() => scrollToSection(child.targetId)}
                              className={`w-full text-left block px-4 py-2.5 transition-colors border-l-2 cursor-pointer ${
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

          {/* RIGHT: Contact Us Button + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold rounded-lg bg-[#00C8C8] text-[#071B2A] hover:bg-[#00AFAF] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              Contact Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-[4px] text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#253746] border-t border-white/10 text-white max-h-[calc(100vh-68px)] overflow-y-auto shadow-xl">
          <div className="container-corporate py-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const expanded = mobileExpanded === item.label;
              const active = isNavItemActive(item);

              return (
                <div key={item.label} className="border-b border-white/10 last:border-b-0">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        if (hasChildren) {
                          setMobileExpanded(expanded ? null : item.label);
                        } else {
                          scrollToSection(item.targetId);
                        }
                      }}
                      className={`flex-1 text-left py-3 text-[14px] font-medium ${
                        active ? 'text-[#527B94] font-semibold' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                    {hasChildren && (
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.label)}
                        className="p-2 text-white/70 hover:text-white"
                        aria-label={`Expand ${item.label}`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    )}
                  </div>
                  {hasChildren && expanded && (
                    <div className="pl-4 pb-3 space-y-1.5 border-l-2 border-[#527B94] ml-1 mb-2">
                      {item.children!.map((child) => (
                        <button
                          key={child.targetId}
                          type="button"
                          onClick={() => scrollToSection(child.targetId)}
                          className="block w-full text-left py-1.5 text-[13px] text-white/80 hover:text-[#527B94]"
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 pb-2">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="flex items-center justify-center w-full px-4 py-3 text-[14px] font-semibold rounded-[4px] bg-[#527B94] text-white"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
