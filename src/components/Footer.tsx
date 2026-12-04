import { Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { PranavaMark } from './MedicalGraphics';
import { CENTRE_INFO, DIAGNOSTIC_SERVICES } from '../data/diagnosticsData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#5D0816] text-white border-t border-[#BCB166]/25">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-3 text-left cursor-pointer"
            >
              <PranavaMark className="w-9 h-9" inverted />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-white">
                  {CENTRE_INFO.brandName}
                </div>
                <div className="text-xs text-[#BCB166] tracking-wide">
                  {CENTRE_INFO.descriptor}
                </div>
              </div>
            </button>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              A contemporary clinical diagnostics and preventive healthcare centre in Indiranagar, Bengaluru, bringing pathology, imaging, cardiac testing, and physician consultations together with clear tariffs in Indian Rupees (₹).
            </p>
            <div className="pt-1 flex items-center gap-4 text-xs text-white/70">
              <span>{CENTRE_INFO.paymentModes}</span>
            </div>
          </div>

          {/* Column 2: Diagnostic Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#BCB166] mb-4">
              Diagnostic Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {DIAGNOSTIC_SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(service.route)}
                    className="text-white/80 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-[#BCB166] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', route: '/' },
                { label: 'About Us', route: '/about' },
                { label: 'Doctor Consultation', route: '/doctors' },
                { label: 'Health Insights', route: '/insights' },
                { label: 'FAQs', route: '/#faqs' },
                { label: 'Contact & Directions', route: '/contact' },
              ].map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-white/80 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#BCB166] mb-4">
              Visit Our Centre
            </h3>
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF876F] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{CENTRE_INFO.addressLine1}</p>
                  <p className="text-white/75">{CENTRE_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF876F] shrink-0" aria-hidden="true" />
                <a href={CENTRE_INFO.phoneHref} className="hover:text-white tabular-nums">
                  {CENTRE_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF876F] shrink-0" aria-hidden="true" />
                <a href={`mailto:${CENTRE_INFO.email}`} className="hover:text-white">
                  {CENTRE_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#FF876F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs leading-relaxed text-white/80 tabular-nums">
                  <p>{CENTRE_INFO.hoursWeekday}</p>
                  <p>{CENTRE_INFO.hoursSunday}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BCB166] hover:text-white transition-colors pt-1 cursor-pointer"
            >
              <span>View Indiranagar Map & Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getFullYear()} {CENTRE_INFO.brandName}, Bengaluru. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
            <span className="text-[#BCB166]/85">
              PCPNDT Compliant · Pre-natal sex determination is strictly prohibited
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
