import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { PranavaMark } from './MedicalGraphics';
import { CENTRE_INFO, DIAGNOSTIC_SERVICES, formatInr } from '../data/diagnosticsData';

interface HeaderProps {
  currentRoute: string;
  onNavigate: (route: string, preselectService?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const go = (route: string, service?: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(route, service);
  };

  const isServiceRoute = currentRoute.startsWith('/services/');

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1280px] mx-auto rounded-2xl transition-all duration-200 border ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-[#1D191A]/10 shadow-[0_12px_36px_-18px_rgba(29,25,26,0.22)]'
            : 'bg-white/90 backdrop-blur-sm border-[#1D191A]/8 shadow-[0_8px_24px_-16px_rgba(29,25,26,0.12)]'
        }`}
      >
        <div className="flex items-center justify-between gap-8 px-5 sm:px-7 h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => go('/')}
            className="flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap group cursor-pointer"
            aria-label="Pranava Diagnostics Home"
          >
            <PranavaMark className="w-8 h-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-[17px] font-bold tracking-tight text-[#1D191A] whitespace-nowrap">
              {CENTRE_INFO.brandName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#5C5556]" aria-label="Primary Navigation">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isServiceRoute || servicesOpen
                    ? 'text-[#BC102A]'
                    : 'hover:text-[#1D191A]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#BC102A]' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-[660px] rounded-2xl bg-white border border-[#1D191A]/10 shadow-[0_24px_56px_-20px_rgba(29,25,26,0.22)] p-6">
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#1D191A]/8">
                    <span className="text-xs font-medium tracking-wide text-[#5C5556]">
                      Diagnostic Services · Indicative Tariffs in INR (₹)
                    </span>
                    <button
                      type="button"
                      onClick={() => go('/doctors')}
                      className="text-xs font-semibold text-[#BC102A] hover:text-[#F85163] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>Doctor Consultations</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                    {DIAGNOSTIC_SERVICES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => go(service.route)}
                        className="group flex items-start justify-between gap-3 p-3 rounded-xl text-left hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#BCB166] tabular-nums">
                              {service.index}
                            </span>
                            <span className="text-sm font-semibold text-[#1D191A] group-hover:text-[#BC102A] transition-colors truncate">
                              {service.name}
                            </span>
                          </div>
                          <p className="text-xs text-[#5C5556] mt-1 line-clamp-1">
                            {service.tagline}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#1D191A]/80 tabular-nums whitespace-nowrap pt-0.5">
                          From {formatInr(service.startingTariffInr)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go('/health-packages')}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                currentRoute === '/health-packages'
                  ? 'text-[#BC102A] border-[#BC102A]'
                  : 'border-transparent hover:text-[#1D191A]'
              }`}
            >
              Health Packages
            </button>

            <button
              type="button"
              onClick={() => go('/departments')}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                currentRoute === '/departments' || currentRoute === '/doctors'
                  ? 'text-[#BC102A] border-[#BC102A]'
                  : 'border-transparent hover:text-[#1D191A]'
              }`}
            >
              Departments
            </button>

            <button
              type="button"
              onClick={() => go('/about')}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                currentRoute === '/about'
                  ? 'text-[#BC102A] border-[#BC102A]'
                  : 'border-transparent hover:text-[#1D191A]'
              }`}
            >
              About
            </button>

            <button
              type="button"
              onClick={() => go('/contact')}
              className={`py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                currentRoute === '/contact'
                  ? 'text-[#BC102A] border-[#BC102A]'
                  : 'border-transparent hover:text-[#1D191A]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => go('/contact#appointment-form')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold text-white bg-[#BC102A] hover:bg-[#9E0D23] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#1D191A] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#1D191A]/8 px-5 py-5 bg-white rounded-b-2xl max-h-[80vh] overflow-y-auto">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('/')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => go('/about')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => go('/health-packages')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Health Packages (₹)
              </button>
              <button
                type="button"
                onClick={() => go('/departments')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Departments
              </button>
              <button
                type="button"
                onClick={() => go('/doctors')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Doctor Consultation
              </button>
              <button
                type="button"
                onClick={() => go('/insights')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Health Insights
              </button>
              <button
                type="button"
                onClick={() => go('/contact')}
                className="w-full text-left py-2.5 px-3 rounded-lg text-sm font-semibold text-[#1D191A] hover:bg-[#F5F5F5]"
              >
                Contact
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-[#1D191A]/8">
              <p className="px-3 text-xs font-medium text-[#5C5556] mb-2">
                Diagnostic Services
              </p>
              <div className="grid grid-cols-1 gap-1">
                {DIAGNOSTIC_SERVICES.slice(0, 5).map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => go(service.route)}
                    className="flex items-center justify-between py-2 px-3 rounded-lg text-sm text-[#1D191A] hover:bg-[#F5F5F5]"
                  >
                    <span>{service.name}</span>
                    <span className="text-xs text-[#5C5556] tabular-nums">
                      From {formatInr(service.startingTariffInr)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#1D191A]/8 flex flex-col gap-2.5">
              <a
                href={CENTRE_INFO.phoneHref}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#1D191A]/15 text-sm font-semibold text-[#1D191A] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#BC102A]" aria-hidden="true" />
                <span>Call {CENTRE_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => go('/contact#appointment-form')}
                className="w-full py-3 px-4 rounded-xl bg-[#BC102A] text-white text-sm font-semibold"
              >
                Book Appointment
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
