import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Clock, FileText, Phone, Search } from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { EcgWaveformSvg, DiagnosticScanRings } from '../components/MedicalGraphics';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  DiagnosticService,
  formatInr,
} from '../data/diagnosticsData';

interface ServiceDetailPageProps {
  service: DiagnosticService;
  onNavigate: (route: string, preselectService?: string) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const categories = ['All', ...Array.from(new Set(service.availableTests.map((t) => t.category)))];

  const filteredTests = service.availableTests.filter((test) => {
    const matchesCat = selectedCategory === 'All' || test.category === selectedCategory;
    const matchesQuery =
      !searchTerm.trim() ||
      test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const isDarkHero = service.editorialTheme === 'ecg' || service.editorialTheme === 'xray';

  const siblingServices = DIAGNOSTIC_SERVICES.filter(
    (s) => s.id !== service.id && s.availableTests.length > 0
  );

  return (
    <div className="pb-20">
      {/* Distinctive Tailored Hero per Diagnostic Modality */}
      <section
        className={`relative overflow-hidden py-14 lg:py-20 ${
          service.editorialTheme === 'ecg'
            ? 'bg-[#5D0816] text-white'
            : service.editorialTheme === 'xray'
              ? 'bg-[#1D191A] text-white'
              : 'bg-white border-b border-[#1D191A]/8 text-[#1D191A]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className={`flex items-center gap-2 text-xs mb-8 ${
              isDarkHero ? 'text-white/70' : 'text-[#5C5556]'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:underline cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span>Diagnostic Services</span>
            <span aria-hidden="true">/</span>
            <span className={isDarkHero ? 'text-[#BCB166] font-semibold' : 'text-[#BC102A] font-semibold'}>
              {service.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wide">
                <span className="text-[#BCB166] tabular-nums">Service {service.index}</span>
                <span aria-hidden="true" className={isDarkHero ? 'text-white/30' : 'text-[#1D191A]/25'}>
                  ·
                </span>
                <span className={isDarkHero ? 'text-[#FF876F]' : 'text-[#BC102A]'}>
                  Indicative from {formatInr(service.startingTariffInr)}
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em]">
                {service.shortTitle}
              </h1>

              <p
                className={`text-base leading-[1.7] max-w-xl ${
                  isDarkHero ? 'text-white/85' : 'text-[#5C5556]'
                }`}
              >
                {service.description}
              </p>

              {service.editorialTheme === 'ecg' && (
                <div className="pt-2">
                  <EcgWaveformSvg className="w-full h-14 text-white" stroke="#FF876F" grid />
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact#appointment-form',
                      `${service.name} (from ${formatInr(service.startingTariffInr)})`
                    )
                  }
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isDarkHero
                      ? 'bg-white text-[#BC102A] hover:bg-[#F5F5F5]'
                      : 'bg-[#BC102A] text-white hover:bg-[#9E0D23]'
                  }`}
                >
                  <span>Book {service.name} Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={CENTRE_INFO.phoneHref}
                  className={`inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold border transition-colors tabular-nums ${
                    isDarkHero
                      ? 'border-white/25 text-white hover:bg-white/10'
                      : 'border-[#1D191A]/15 text-[#1D191A] hover:bg-[#F5F5F5]'
                  }`}
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>{CENTRE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              {service.editorialTheme === 'ultrasound' && (
                <DiagnosticScanRings className="hidden sm:block absolute -right-10 -top-10 w-64 h-64 opacity-70 pointer-events-none" />
              )}
              <div
                className={`relative overflow-hidden border ${
                  service.editorialTheme === 'ultrasound'
                    ? 'rounded-tl-[110px] rounded-tr-3xl rounded-b-3xl border-[#1D191A]/10'
                    : service.editorialTheme === 'tmt'
                      ? 'rounded-tr-[96px] rounded-bl-[64px] rounded-tl-2xl rounded-br-2xl border-[#1D191A]/10'
                      : isDarkHero
                        ? 'rounded-3xl border-white/15'
                        : 'rounded-3xl border-[#1D191A]/10'
                } aspect-[4/3]`}
              >
                <ClinicalImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Operational Metadata Row */}
          <div
            className={`mt-12 pt-7 border-t grid grid-cols-1 md:grid-cols-3 gap-6 ${
              isDarkHero ? 'border-white/15' : 'border-[#1D191A]/10'
            }`}
          >
            <div className="flex items-start gap-3">
              <Clock
                className={`w-4 h-4 shrink-0 mt-1 ${isDarkHero ? 'text-[#BCB166]' : 'text-[#BC102A]'}`}
                aria-hidden="true"
              />
              <div>
                <p className={`text-xs font-semibold ${isDarkHero ? 'text-white/70' : 'text-[#5C5556]'}`}>
                  Typical Duration
                </p>
                <p className="text-sm font-medium mt-0.5">{service.typicalDuration}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText
                className={`w-4 h-4 shrink-0 mt-1 ${isDarkHero ? 'text-[#BCB166]' : 'text-[#BC102A]'}`}
                aria-hidden="true"
              />
              <div>
                <p className={`text-xs font-semibold ${isDarkHero ? 'text-white/70' : 'text-[#5C5556]'}`}>
                  Report Turnaround
                </p>
                <p className="text-sm font-medium mt-0.5">{service.reportingTime}</p>
              </div>
            </div>
            <div>
              <p className={`text-xs font-semibold ${isDarkHero ? 'text-white/70' : 'text-[#5C5556]'}`}>
                Prescription Guidance
              </p>
              <p className="text-sm font-medium mt-0.5">{service.prescriptionNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Available Examinations & Transparent INR (₹) Tariff Directory */}
      <section className="py-16 lg:py-20 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-2">
              Available Investigations & Tariffs
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D191A]">
              {service.name} Directory in Indian Rupees (₹)
            </h2>
            <p className="text-sm text-[#5C5556] mt-2">{service.tariffNote}</p>
          </div>

          {service.availableTests.length > 4 && (
            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#5C5556] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Filter ${service.name.toLowerCase()} tests...`}
                aria-label={`Search ${service.name} investigations`}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1D191A]/12 text-sm text-[#1D191A] placeholder:text-[#5C5556]/70"
              />
            </div>
          )}
        </div>

        {categories.length > 2 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#BC102A] text-white'
                    : 'bg-white border border-[#1D191A]/10 text-[#1D191A] hover:bg-[#1D191A]/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="bg-white rounded-3xl border border-[#1D191A]/8 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1D191A]/10 text-xs font-semibold text-[#5C5556] bg-[#F5F5F5]/70">
                  <th className="py-4 px-6">Investigation</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Preparation</th>
                  <th className="py-4 px-4">Reporting</th>
                  <th className="py-4 px-4 text-right">Indicative Tariff</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D191A]/8 text-sm">
                {filteredTests.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 px-6 text-center text-[#5C5556]">
                      No investigations matched “{searchTerm}”. Contact our desk at {CENTRE_INFO.phoneDisplay} for additional test enquiries.
                    </td>
                  </tr>
                ) : (
                  filteredTests.map((test) => (
                    <tr key={test.name} className="hover:bg-[#F5F5F5]/60 transition-colors">
                      <td className="py-4 px-6 font-semibold text-[#1D191A]">{test.name}</td>
                      <td className="py-4 px-4 text-xs text-[#5C5556]">{test.category}</td>
                      <td className="py-4 px-4 text-xs text-[#5C5556]">{test.preparation}</td>
                      <td className="py-4 px-4 text-xs text-[#5C5556] tabular-nums">{test.reportingWindow}</td>
                      <td className="py-4 px-4 text-right font-display font-bold text-[#BC102A] tabular-nums whitespace-nowrap">
                        {formatInr(test.tariffInr)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate(
                              '/contact#appointment-form',
                              `${service.name} (from ${formatInr(service.startingTariffInr)})`
                            )
                          }
                          className="text-xs font-semibold text-[#1D191A] hover:text-[#BC102A] underline underline-offset-4 whitespace-nowrap cursor-pointer"
                        >
                          Enquire
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Patient Preparation & Facility Environment Split */}
      <section className="py-12 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-[32px] border border-[#1D191A]/8 p-7 sm:p-10">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
              Patient Preparation Guide
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D191A]">
              Preparing for Your {service.name} Visit
            </h2>
            <ul className="space-y-3.5 pt-2">
              {service.preparationSteps.map((step) => (
                <li key={step} className="flex items-start gap-3 text-sm text-[#5C5556] leading-relaxed">
                  <span className="w-5 h-5 rounded-full bg-[#BC102A]/10 text-[#BC102A] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" aria-hidden="true" />
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#1D191A]/8">
              <ClinicalImage
                src={service.secondaryImage}
                alt={service.secondaryImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs + Other Modalities */}
      <section className="py-12 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#1D191A] mb-5">
              Common {service.name} Questions
            </h2>
            <div className="bg-white rounded-3xl border border-[#1D191A]/8 px-6 divide-y divide-[#1D191A]/10">
              {service.faqs.map((faq, idx) => (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    aria-expanded={openFaq === idx}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-[#1D191A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#BC102A] transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="mt-3 text-sm text-[#5C5556] leading-relaxed">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#1D191A]/8 p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-[#1D191A] mb-4">
              Explore Other Diagnostic Services
            </h3>
            <div className="divide-y divide-[#1D191A]/8">
              {siblingServices.map((sib) => (
                <button
                  key={sib.id}
                  type="button"
                  onClick={() => onNavigate(sib.route)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div>
                    <span className="text-sm font-semibold text-[#1D191A] group-hover:text-[#BC102A] transition-colors">
                      {sib.shortTitle}
                    </span>
                    <p className="text-xs text-[#5C5556] mt-0.5 tabular-nums">
                      Indicative from {formatInr(sib.startingTariffInr)}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#BC102A] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
