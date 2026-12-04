import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Phone,
  ChevronDown,
  Clock,
  MapPin,
  Check,
  Calendar,
} from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import {
  DiagnosticScanRings,
  EcgWaveformSvg,
  CalibrationRule,
} from '../components/MedicalGraphics';
import { AppointmentForm, AppointmentSubmission } from '../components/AppointmentForm';
import {
  CENTRE_INFO,
  DIAGNOSTIC_SERVICES,
  HEALTH_PACKAGES,
  DEPARTMENTS,
  PATIENT_JOURNEY,
  FACILITY_GALLERY,
  WHY_CHOOSE_ITEMS,
  VISIT_GUIDE_ITEMS,
  HEALTH_INSIGHTS,
  HOME_FAQS,
  IMAGES,
  formatInr,
} from '../data/diagnosticsData';

interface HomePageProps {
  onNavigate: (route: string, preselectService?: string) => void;
  onAppointmentSubmit: (submission: AppointmentSubmission) => void;
  defaultService?: string;
}

export function HomePage({
  onNavigate,
  onAppointmentSubmit,
  defaultService,
}: HomePageProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activePackageIdx, setActivePackageIdx] = useState(1);
  const [openDeptId, setOpenDeptId] = useState<string>(DEPARTMENTS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeService = DIAGNOSTIC_SERVICES[activeServiceIdx];
  const activePackage = HEALTH_PACKAGES[activePackageIdx];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-clip">
      {/* =====================================================================
          SECTION 01: IMMERSIVE ASYMMETRICAL HERO
      ===================================================================== */}
      <section className="relative pt-6 pb-16 lg:pt-10 lg:pb-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-6">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-[#5C5556] mb-6">
                  <span className="text-[#BC102A] font-semibold">Indiranagar, Bengaluru</span>
                  <span aria-hidden="true" className="text-[#BCB166]">·</span>
                  <span>Diagnostics & Preventive Healthcare</span>
                </div>

                <h1 className="font-display text-[clamp(2.4rem,4.3vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#1D191A] max-w-[16ch]">
                  Better Insights.{' '}
                  <span className="text-[#BC102A]">Clearer Health</span>{' '}
                  Decisions.
                </h1>

                <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.65] text-[#5C5556] max-w-[50ch]">
                  Discover dependable diagnostic services, modern testing facilities, and unhurried clinical consultation designed around patient comfort—with transparent tariffs in Indian Rupees.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('home-booking')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Book an Appointment</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('service-directory')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#1D191A]/5 text-[#1D191A] border border-[#1D191A]/15 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore Diagnostic Services</span>
                  </button>
                </div>
              </div>

              {/* Subtle Editorial Waveform & Descriptor */}
              <div className="mt-10 pt-6 border-t border-[#1D191A]/10">
                <div className="flex items-center justify-between text-xs text-[#5C5556] mb-2">
                  <span className="font-editorial italic text-sm text-[#1D191A]">
                    Clarity begins with careful, well-organised diagnostics.
                  </span>
                  <span className="hidden sm:inline tabular-nums text-[#BCB166] font-medium">
                    7 Core Modalities
                  </span>
                </div>
                <EcgWaveformSvg className="w-full h-9 opacity-80" stroke="#F85163" />
              </div>
            </div>

            {/* Right Asymmetrical Curved Visual Composition */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px]">
              {/* Soft Coral Ambient Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-radial from-[#FF876F]/24 via-[#F85163]/8 to-transparent blur-2xl pointer-events-none"
              />

              {/* Circular Scan Calibration Reticle */}
              <DiagnosticScanRings className="absolute -right-6 -top-6 w-[320px] sm:w-[430px] h-[320px] sm:h-[430px] pointer-events-none opacity-85" />

              {/* Curved Architectural Image Mask */}
              <div className="relative w-full h-full min-h-[380px] sm:min-h-[480px] rounded-tl-[120px] sm:rounded-tl-[160px] rounded-tr-3xl rounded-br-[88px] rounded-bl-3xl overflow-hidden bg-white shadow-[0_24px_60px_-24px_rgba(29,25,26,0.22)] border border-[#1D191A]/8">
                <ClinicalImage
                  src={IMAGES.heroDiagnostics}
                  alt="Indian radiologist and clinical laboratory doctor reviewing diagnostic imaging on a glass workstation at Pranava Diagnostics"
                  className="w-full h-full object-cover"
                  priority
                />
                {/* Measured Scrim & Subtle Bottom Service Caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1D191A]/85 via-[#1D191A]/35 to-transparent p-6 sm:p-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#BCB166] font-medium tracking-wide">
                      Pathology · Imaging · Cardiology
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                      Modern diagnostic workflows with same-day routine reporting
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/health-packages')}
                    className="shrink-0 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-[#BC102A] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                    aria-label="Explore Preventive Health Packages"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Horizontal Quick Access & INR Tariff Strip Below Hero Split */}
          <div className="mt-10 bg-white rounded-2xl border border-[#1D191A]/10 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#1D191A]/10">
            <div className="lg:pr-6">
              <div className="flex items-center gap-2 text-xs text-[#5C5556] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#BC102A]" aria-hidden="true" />
                <span>Centre Operating Hours</span>
              </div>
              <p className="text-sm font-semibold text-[#1D191A] tabular-nums">
                Mon–Sat · 7:00 AM – 8:00 PM
              </p>
              <p className="text-xs text-[#5C5556] mt-0.5 tabular-nums">
                Sunday · 7:30 AM – 2:00 PM
              </p>
            </div>

            <div className="lg:px-6">
              <div className="flex items-center gap-2 text-xs text-[#5C5556] mb-1">
                <Phone className="w-3.5 h-3.5 text-[#BC102A]" aria-hidden="true" />
                <span>Appointment Helpline</span>
              </div>
              <a
                href={CENTRE_INFO.phoneHref}
                className="text-sm font-semibold text-[#1D191A] hover:text-[#BC102A] transition-colors tabular-nums block"
              >
                {CENTRE_INFO.phoneDisplay}
              </a>
              <p className="text-xs text-[#5C5556] mt-0.5">
                Walk-ins & scheduled slots
              </p>
            </div>

            <div className="lg:px-6">
              <div className="flex items-center gap-2 text-xs text-[#5C5556] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#BC102A]" aria-hidden="true" />
                <span>Indicative Tariffs (INR)</span>
              </div>
              <p className="text-sm font-semibold text-[#1D191A] tabular-nums">
                Blood Tests from {formatInr(300)} · Packages {formatInr(950)}
              </p>
              <p className="text-xs text-[#5C5556] mt-0.5">
                Home sample collection available
              </p>
            </div>

            <div className="lg:pl-6 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5C5556] mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#BC102A]" aria-hidden="true" />
                  <span>Bengaluru Location</span>
                </div>
                <p className="text-sm font-semibold text-[#1D191A]">
                  100 Feet Road, Indiranagar
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="shrink-0 text-xs font-semibold text-[#BC102A] hover:text-[#F85163] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02: DIAGNOSTIC CONFIDENCE — EDITORIAL BRAND INTRODUCTION
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-y border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-[#BCB166]" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                  Your Health, Our Priority
                </span>
              </div>

              <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                Every Detail Matters in Your Health Journey.
              </h2>

              <p className="font-editorial italic text-lg text-[#5C5556] leading-relaxed">
                “A diagnostic visit should feel calm, clear, and respectful—never rushed or clinical in the cold sense.”
              </p>

              <p className="text-[15px] leading-[1.75] text-[#5C5556]">
                At {CENTRE_INFO.brandName}, we bring together clinical pathology, ultrasound sonography, digital X-ray, cardiac ECG and TMT testing, and preventive consultations within an architectural, sunlit Bengaluru centre. From transparent Rupee billing at reception to attentive guidance after your test, every step is thoughtfully organised.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#BC102A] hover:text-[#7B091B] transition-colors cursor-pointer"
                >
                  <span className="border-b border-[#BC102A]/40 pb-0.5 group-hover:border-[#BC102A]">
                    Discover Our Centre
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Overlapping Architectural Composition */}
            <div className="lg:col-span-7 relative">
              <div className="relative pl-0 sm:pl-8 pb-12 sm:pb-16">
                {/* Main Rounded Reception Architecture Photograph */}
                <div className="rounded-[28px] overflow-hidden border border-[#1D191A]/8 aspect-[16/10] bg-[#F5F5F5]">
                  <ClinicalImage
                    src={IMAGES.centreReception}
                    alt="Sunlit architectural reception and patient waiting lounge at Pranava Diagnostics Indiranagar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping Laboratory Craft Inset */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:left-0 sm:bottom-0 w-full sm:w-[46%] rounded-2xl overflow-hidden bg-white p-2 shadow-[0_20px_48px_-20px_rgba(29,25,26,0.28)] border border-[#1D191A]/8">
                  <div className="rounded-xl overflow-hidden aspect-[4/3]">
                    <ClinicalImage
                      src={IMAGES.bloodLab}
                      alt="Indian clinical laboratory technologist operating automated biochemistry analyser"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-2 pt-2.5 pb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1D191A]">In-House Pathology Lab</span>
                    <span className="text-[#BCB166] font-medium">Indiranagar</span>
                  </div>
                </div>

                {/* Subtle Calibration Graphic */}
                <div className="hidden sm:block absolute -top-5 right-6 w-44">
                  <CalibrationRule />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 03: INTERACTIVE DIAGNOSTIC SERVICE DIRECTORY (ALL 7 SERVICES)
      ===================================================================== */}
      <section id="service-directory" className="py-20 lg:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
                Explore Our Diagnostic Services
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1D191A]">
                Seven Integrated Diagnostic Pathways Under One Roof.
              </h2>
            </div>
            <p className="text-sm text-[#5C5556] max-w-sm leading-relaxed">
              Select a diagnostic modality below to inspect preparation guidance, reporting windows, and indicative Indian Rupee tariffs.
            </p>
          </div>

          {/* Interactive Central Circular Diagnostic Directory Hub */}
          <div className="bg-white rounded-[32px] border border-[#1D191A]/8 p-6 sm:p-10 mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Service Selector List (01–07) */}
              <div className="lg:col-span-4 space-y-1.5" role="tablist" aria-label="Diagnostic Service Directory">
                {DIAGNOSTIC_SERVICES.map((service, idx) => {
                  const isActive = idx === activeServiceIdx;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#BC102A] text-white'
                          : 'bg-transparent text-[#1D191A] hover:bg-[#F5F5F5]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            isActive ? 'text-[#BCB166]' : 'text-[#BCB166]'
                          }`}
                        >
                          {service.index}
                        </span>
                        <span className="text-sm font-semibold truncate">
                          {service.name}
                        </span>
                      </div>
                      <span
                        className={`text-xs tabular-nums whitespace-nowrap ${
                          isActive ? 'text-white/85' : 'text-[#5C5556]'
                        }`}
                      >
                        From {formatInr(service.startingTariffInr)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Circular Diagnostic Scan Focal Visual */}
              <div className="lg:col-span-4 flex items-center justify-center relative py-4">
                <DiagnosticScanRings className="w-[290px] sm:w-[340px] h-[290px] sm:h-[340px]" />
                <div className="absolute w-[210px] sm:w-[248px] h-[210px] sm:h-[248px] rounded-full overflow-hidden border-4 border-white shadow-[0_20px_48px_-16px_rgba(188,16,42,0.24)] bg-[#F5F5F5]">
                  <ClinicalImage
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right Active Service Editorial Detail */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5C5556] mb-2">
                    <span className="font-semibold text-[#BC102A] tabular-nums">
                      Service {activeService.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Indicative from {formatInr(activeService.startingTariffInr)}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1D191A]">
                    {activeService.shortTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#5C5556]">
                    {activeService.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1D191A]/10 space-y-2 text-xs text-[#5C5556]">
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#1D191A] font-semibold">Typical Visit</span>
                    <span className="text-right">{activeService.typicalDuration}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[#1D191A] font-semibold">Report Delivery</span>
                    <span className="text-right">{activeService.reportingTime}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate(activeService.route)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1D191A] hover:bg-[#BC102A] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact#appointment-form', `${activeService.name} (from ${formatInr(activeService.startingTariffInr)})`)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#1D191A]/15 hover:border-[#BC102A] text-xs font-semibold text-[#1D191A] hover:text-[#BC102A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Book Slot</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetric Editorial Showcase Across All 7 Services (Varied Proportions, Zero Identical Grid) */}
          <div className="space-y-6">
            {/* Row A: Wide Horizontal Blood Labs Feature + Circular Crop Ultrasound */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* 01 Blood Labs — Wide Horizontal Split */}
              <article className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#1D191A]/8 grid grid-cols-1 sm:grid-cols-12 group">
                <div className="sm:col-span-6 overflow-hidden min-h-[240px]">
                  <ClinicalImage
                    src={DIAGNOSTIC_SERVICES[0].image}
                    alt={DIAGNOSTIC_SERVICES[0].imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#5C5556] mb-3">
                      <span className="font-semibold text-[#BCB166] tabular-nums">01</span>
                      <span className="tabular-nums font-semibold text-[#1D191A]">
                        From {formatInr(DIAGNOSTIC_SERVICES[0].startingTariffInr)}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1D191A]">
                      Blood Labs
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5C5556] leading-relaxed">
                      {DIAGNOSTIC_SERVICES[0].summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(DIAGNOSTIC_SERVICES[0].route)}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* 02 Ultrasound — Editorial Circular Visual Crop */}
              <article className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#1D191A]/8 flex flex-col justify-between group">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold text-[#BCB166] tabular-nums">02</span>
                    <h3 className="font-display text-xl font-bold text-[#1D191A] mt-1">
                      Ultrasound
                    </h3>
                    <p className="text-xs font-semibold text-[#1D191A]/80 tabular-nums mt-1">
                      From {formatInr(DIAGNOSTIC_SERVICES[1].startingTariffInr)}
                    </p>
                  </div>
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 border-2 border-[#F5F5F5] shadow-sm">
                    <ClinicalImage
                      src={DIAGNOSTIC_SERVICES[1].image}
                      alt={DIAGNOSTIC_SERVICES[1].imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <p className="mt-4 text-sm text-[#5C5556] leading-relaxed">
                  {DIAGNOSTIC_SERVICES[1].summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(DIAGNOSTIC_SERVICES[1].route)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            </div>

            {/* Row B: Digital X-Ray (4 cols) + ECG Waveform Panel (4 cols) + TMT Stress Panel (4 cols) with Distinct Internal Structures */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* 03 Digital X-Ray — Arch Top Photo */}
              <article className="md:col-span-4 bg-white rounded-3xl p-6 border border-[#1D191A]/8 flex flex-col justify-between group">
                <div>
                  <div className="rounded-t-[84px] rounded-b-2xl overflow-hidden aspect-[4/3] mb-5">
                    <ClinicalImage
                      src={DIAGNOSTIC_SERVICES[2].image}
                      alt={DIAGNOSTIC_SERVICES[2].imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-[#BCB166] tabular-nums">03 · Radiography</span>
                    <span className="font-semibold text-[#1D191A] tabular-nums">
                      From {formatInr(DIAGNOSTIC_SERVICES[2].startingTariffInr)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D191A]">X-Ray</h3>
                  <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
                    {DIAGNOSTIC_SERVICES[2].summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(DIAGNOSTIC_SERVICES[2].route)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>

              {/* 04 ECG — Crimson Accented Cardiac Waveform Panel */}
              <article className="md:col-span-4 bg-[#6D091A] text-white rounded-3xl p-6 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between text-xs mb-3">
                    <span className="font-semibold text-[#BCB166] tabular-nums">04 · Cardiac Rhythm</span>
                    <span className="font-semibold text-white tabular-nums">
                      From {formatInr(DIAGNOSTIC_SERVICES[3].startingTariffInr)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">ECG</h3>
                  <p className="mt-2 text-sm text-white/80 leading-relaxed">
                    {DIAGNOSTIC_SERVICES[3].summary}
                  </p>
                  <div className="my-4">
                    <EcgWaveformSvg className="w-full h-10" stroke="#FF876F" />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[16/10]">
                    <ClinicalImage
                      src={DIAGNOSTIC_SERVICES[3].image}
                      alt={DIAGNOSTIC_SERVICES[3].imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(DIAGNOSTIC_SERVICES[3].route)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#FF876F] hover:text-white cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>

              {/* 05 TMT — Bottom Visual Editorial Frame */}
              <article className="md:col-span-4 bg-white rounded-3xl p-6 border border-[#1D191A]/8 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-[#BCB166] tabular-nums">05 · Exercise Cardiology</span>
                    <span className="font-semibold text-[#1D191A] tabular-nums">
                      From {formatInr(DIAGNOSTIC_SERVICES[4].startingTariffInr)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D191A]">TMT</h3>
                  <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
                    {DIAGNOSTIC_SERVICES[4].summary}
                  </p>
                  <div className="mt-5 rounded-2xl overflow-hidden aspect-[4/3]">
                    <ClinicalImage
                      src={DIAGNOSTIC_SERVICES[4].image}
                      alt={DIAGNOSTIC_SERVICES[4].imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(DIAGNOSTIC_SERVICES[4].route)}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            </div>

            {/* Row C: Health Packages (5 cols) + Departments & Doctor Consultation (7 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* 06 Health Packages */}
              <article className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#1D191A]/8 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="font-semibold text-[#BCB166] tabular-nums">06 · Preventive Care</span>
                    <span className="font-semibold text-[#BC102A] tabular-nums">
                      ₹950 – ₹4,950
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D191A]">
                    Health Packages
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
                    {DIAGNOSTIC_SERVICES[5].summary}
                  </p>
                </div>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('/health-packages')}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <div className="w-32 h-24 rounded-2xl overflow-hidden shrink-0">
                    <ClinicalImage
                      src={DIAGNOSTIC_SERVICES[5].image}
                      alt={DIAGNOSTIC_SERVICES[5].imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>

              {/* 07 Departments & Doctor Consultation */}
              <article className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#1D191A]/8 grid grid-cols-1 sm:grid-cols-12 group">
                <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-[#BCB166] tabular-nums">07 · Clinical Guidance</span>
                      <span className="font-semibold text-[#1D191A] tabular-nums">
                        From {formatInr(DIAGNOSTIC_SERVICES[6].startingTariffInr)}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#1D191A]">
                      Departments & Doctor Consultation
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5C5556] leading-relaxed">
                      {DIAGNOSTIC_SERVICES[6].summary}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onNavigate('/departments')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/doctors')}
                      className="text-xs font-semibold text-[#5C5556] hover:text-[#1D191A] cursor-pointer"
                    >
                      Consultation Info
                    </button>
                  </div>
                </div>
                <div className="sm:col-span-6 overflow-hidden min-h-[220px]">
                  <ClinicalImage
                    src={DIAGNOSTIC_SERVICES[6].image}
                    alt={DIAGNOSTIC_SERVICES[6].imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04: THE DIAGNOSTIC EXPERIENCE — HORIZONTAL 4-STAGE JOURNEY
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-16">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
              The Patient Journey
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
              Simple Steps. A More Comfortable Diagnostic Experience.
            </h2>
          </div>

          <div className="relative">
            {/* Continuous Horizontal Crimson Track (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[26px] left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#BC102A] via-[#F85163] to-[#BCB166]"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
              {PATIENT_JOURNEY.map((stage, idx) => (
                <div
                  key={stage.step}
                  className={`flex flex-col ${idx % 2 === 1 ? 'lg:pt-10' : ''}`}
                >
                  {/* Number Marker */}
                  <div className="relative z-10 inline-flex items-center gap-3 mb-6">
                    <span className="w-13 h-13 rounded-full bg-white border border-[#BC102A] text-[#BC102A] font-display text-lg font-bold tabular-nums flex items-center justify-center">
                      {stage.step}
                    </span>
                    <span className="lg:hidden h-[1px] flex-1 bg-[#BC102A]/25" aria-hidden="true" />
                  </div>

                  {/* Varied Editorial Image Treatment */}
                  <div
                    className={`overflow-hidden mb-5 bg-[#F5F5F5] border border-[#1D191A]/8 ${
                      idx === 1
                        ? 'rounded-t-[64px] rounded-b-2xl aspect-[4/3]'
                        : idx === 2
                          ? 'rounded-2xl aspect-[16/10]'
                          : 'rounded-2xl aspect-[4/3]'
                    }`}
                  >
                    <ClinicalImage
                      src={stage.image}
                      alt={stage.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#1D191A]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
                    {stage.summary}
                  </p>
                  <p className="mt-2 text-xs text-[#5C5556]/85 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05: MODERN DIAGNOSTIC TECHNOLOGY — DEEP CRIMSON SHOWCASE
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#5D0816] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#F85163]/14 blur-3xl pointer-events-none"
        />

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy & Main Visual */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#BCB166] mb-3">
                  Equipment & Clinical Precision
                </p>
                <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.015em] text-white max-w-[20ch]">
                  Technology That Supports Better Diagnostic Insights.
                </h2>
              </div>

              <div className="relative rounded-3xl overflow-hidden border border-white/15 aspect-[16/10] bg-[#4F0612]">
                <ClinicalImage
                  src={IMAGES.heroDiagnostics}
                  alt="Indian clinicians reviewing diagnostic scans on high-resolution clinical monitors"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2A040A]/90 via-[#2A040A]/45 to-transparent p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-white/90 tracking-wide">
                    Barcoded Pathology Workflow · Digital Imaging PACS · Supervised Cardiac Monitoring
                  </div>
                  <span className="text-xs font-semibold text-[#BCB166]">
                    Indiranagar Facility
                  </span>
                </div>
              </div>
            </div>

            {/* Right Supporting Equipment Vignettes & Quality Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 lg:pt-8">
              <p className="text-[15px] leading-[1.75] text-white/85">
                Dependable diagnostic reporting relies on appropriate clinical instrumentation operated by trained technologists under routine quality checks. At Pranava Diagnostics, equipment calibration, hygienic testing environments, and structured report verification work together to support clearer conversations between you and your physician.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Automated Lab Analysers', img: IMAGES.bloodLab, alt: 'Automated blood chemistry laboratory analyser' },
                  { title: 'Digital Radiography', img: IMAGES.digitalXray, alt: 'Digital ceiling-mounted X-ray suite' },
                  { title: 'Sonography & Doppler', img: IMAGES.ultrasoundSuite, alt: 'High-definition ultrasound room' },
                  { title: '12-Lead Cardiac ECG', img: IMAGES.ecgMonitoring, alt: 'Modern 12-lead ECG workstation' },
                ].map((eq) => (
                  <div
                    key={eq.title}
                    className="rounded-2xl overflow-hidden bg-white/6 border border-white/12 p-2"
                  >
                    <div className="rounded-xl overflow-hidden aspect-[4/3]">
                      <ClinicalImage
                        src={eq.img}
                        alt={eq.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-xs font-medium text-white/90 px-1.5 pt-2.5 pb-1">
                      {eq.title}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F5F5F5] text-[#BC102A] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Our Diagnostic Facilities</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06: HEALTH PACKAGES — PREVENTIVE HEALTHCARE SHOWCASE (INR ₹)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Editorial Feature Panel */}
          <div className="bg-white rounded-[32px] border border-[#1D191A]/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch mb-8">
            <div className="lg:col-span-5 min-h-[300px]">
              <ClinicalImage
                src={IMAGES.doctorConsultation}
                alt="Senior Indian doctor discussing preventive health check-up reports with an Indian couple"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-[1.5px] bg-[#BCB166]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                    Preventive Health Packages · INR (₹)
                  </span>
                </div>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                  Make Preventive Health a Part of Your Routine.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#5C5556] max-w-xl">
                  Thoughtfully assembled screening panels tailored for Indian families, working professionals, and senior citizens—combining blood pathology, imaging, and consultation with upfront Rupee tariffs.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/health-packages')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Health Packages</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-[#5C5556]">
                  Complimentary home blood collection on packages above ₹1,500
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Horizontal Package Selector (Editorial Catalogue — No Generic Pricing Cards) */}
          <div className="bg-white rounded-[28px] border border-[#1D191A]/8 p-6 sm:p-8">
            <div
              className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#1D191A]/10"
              role="tablist"
              aria-label="Health Package Categories"
            >
              {HEALTH_PACKAGES.map((pkg, idx) => {
                const selected = idx === activePackageIdx;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActivePackageIdx(idx)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selected
                        ? 'bg-[#BC102A] text-white'
                        : 'bg-[#F5F5F5] text-[#1D191A] hover:bg-[#1D191A]/8'
                    }`}
                  >
                    <span>{pkg.name}</span>
                    <span className={`ml-2 tabular-nums ${selected ? 'text-[#BCB166]' : 'text-[#5C5556]'}`}>
                      {formatInr(pkg.tariffInr)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold text-[#1D191A]">
                    {activePackage.name}
                  </h3>
                  <span className="font-display text-2xl font-bold text-[#BC102A] tabular-nums whitespace-nowrap">
                    {formatInr(activePackage.tariffInr)}
                  </span>
                </div>
                <p className="text-xs text-[#5C5556]">
                  {activePackage.parameterCount} · {activePackage.fastingRequired}
                </p>
                <p className="text-sm text-[#5C5556] leading-relaxed">
                  {activePackage.summary}
                </p>
                <p className="text-xs text-[#1D191A] font-medium pt-1">
                  Recommended for: <span className="text-[#5C5556] font-normal">{activePackage.idealFor}</span>
                </p>
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/contact#appointment-form',
                        `${activePackage.name} — ${formatInr(activePackage.tariffInr)}`
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1D191A] hover:bg-[#BC102A] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Enquire for This Package</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/health-packages')}
                    className="text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                  >
                    View Full Catalogue
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:border-[#1D191A]/10 lg:pl-8">
                {activePackage.includedGroups.map((grp) => (
                  <div key={grp.groupName}>
                    <h4 className="text-xs font-semibold tracking-wide text-[#BCB166] mb-2.5">
                      {grp.groupName}
                    </h4>
                    <ul className="space-y-2">
                      {grp.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-[#1D191A]">
                          <Check className="w-4 h-4 text-[#F85163] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07: DEPARTMENTS & DOCTOR CONSULTATION — EDITORIAL SPLIT
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Human-Centred Editorial Imagery */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] border border-[#1D191A]/8 bg-[#F5F5F5]">
                <ClinicalImage
                  src={IMAGES.doctorConsultation}
                  alt="Indian physician explaining health screening results to patients in Indiranagar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-5 p-5 rounded-2xl bg-[#F5F5F5] border border-[#1D191A]/8 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#5C5556]">In-Centre Clinical Consultation</p>
                  <p className="text-sm font-semibold text-[#1D191A] mt-0.5 tabular-nums">
                    Tariffs from {formatInr(600)} to {formatInr(800)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/doctors')}
                  className="text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <span>Consultation Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Department Accordion */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
                  Departments & Doctor Consultation
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                  Expert Guidance Starts With the Right Conversation.
                </h2>
                <p className="mt-3 text-[15px] text-[#5C5556] leading-relaxed">
                  Explore our four clinical departments and coordinate your diagnostic tests with structured medical consultation when you need clarity on reports or preventive follow-up.
                </p>
              </div>

              <div className="divide-y divide-[#1D191A]/10 border-y border-[#1D191A]/10">
                {DEPARTMENTS.map((dept) => {
                  const isOpen = openDeptId === dept.id;
                  return (
                    <div key={dept.id} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenDeptId(isOpen ? '' : dept.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#1D191A] group-hover:text-[#BC102A] transition-colors">
                            {dept.name}
                          </h3>
                          <p className="text-xs text-[#5C5556] mt-1">
                            {dept.shortDesc}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <span className="hidden sm:inline text-xs font-semibold text-[#1D191A] tabular-nums">
                            {formatInr(dept.consultationFeeInr)}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#BC102A] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="mt-4 pt-4 border-t border-[#1D191A]/8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                          <div className="sm:col-span-4 rounded-xl overflow-hidden aspect-[4/3]">
                            <ClinicalImage
                              src={dept.image}
                              alt={dept.imageAlt}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="sm:col-span-8 space-y-3">
                            <p className="text-sm text-[#5C5556] leading-relaxed">
                              {dept.overview}
                            </p>
                            <p className="text-xs text-[#1D191A] tabular-nums">
                              <span className="font-semibold">Hours:</span> {dept.timings}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 pt-1">
                              <button
                                type="button"
                                onClick={() => onNavigate('/departments')}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                              >
                                <span>View Department</span>
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate('/contact#appointment-form', `Doctor Consultation (from ₹600)`)
                                }
                                className="text-xs font-semibold text-[#1D191A] hover:text-[#BC102A] cursor-pointer"
                              >
                                Request Consultation Slot
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 08: INSIDE OUR CENTRE — ASYMMETRICAL FACILITY GALLERY
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
                Inside Our Centre
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                A Calm, Sunlit Space Designed Around Patient Comfort.
              </h2>
            </div>
            <p className="text-xs text-[#5C5556] max-w-xs leading-relaxed">
              Representative clinical environments reflecting our reception lounge, pathology laboratory, private imaging rooms, and cardiac diagnostic bays.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {FACILITY_GALLERY.map((item) => (
              <figure
                key={item.id}
                className={`${item.spanClass} group relative rounded-2xl overflow-hidden bg-white border border-[#1D191A]/8`}
              >
                <div className={`${item.aspectClass} w-full overflow-hidden`}>
                  <ClinicalImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1D191A]/85 via-[#1D191A]/35 to-transparent px-5 py-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/75">{item.area}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 09: WHY PATIENTS CHOOSE OUR DIAGNOSTIC CENTRE
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white border-t border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                Why Pranava Diagnostics
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#1D191A]">
                Healthcare Support Built Around Your Needs.
              </h2>
              <p className="text-[15px] text-[#5C5556] leading-relaxed">
                We focus on the fundamentals that genuinely improve a patient’s visit: organised appointments, spotless suites, clear communication, and straightforward tariffs in ₹.
              </p>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#1D191A]/8">
                <ClinicalImage
                  src={IMAGES.patientCare}
                  alt="Indian healthcare coordinator assisting a senior Indian couple with diagnostic folders"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#1D191A]/10 border-y border-[#1D191A]/10">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.index} className="py-6 grid grid-cols-12 gap-4 items-start">
                  <span className="col-span-2 sm:col-span-1 font-display text-sm font-bold text-[#BCB166] tabular-nums pt-0.5">
                    {item.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-display text-lg font-bold text-[#1D191A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5C5556] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: PATIENT INFORMATION & HEALTH INSIGHTS (MAGAZINE GRID)
      ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
                Patient Information & Health Insights
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                Understand Your Health. Make Informed Choices.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/insights')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#BC102A] hover:text-[#7B091B] whitespace-nowrap cursor-pointer"
            >
              <span>All Health Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Large Featured Article */}
            <article
              onClick={() => onNavigate(`/insights/${HEALTH_INSIGHTS[0].slug}`)}
              className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#1D191A]/8 flex flex-col justify-between group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <ClinicalImage
                  src={HEALTH_INSIGHTS[0].image}
                  alt={HEALTH_INSIGHTS[0].imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5556] mb-3">
                    <span className="font-semibold text-[#BC102A]">
                      {HEALTH_INSIGHTS[0].category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{HEALTH_INSIGHTS[0].publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{HEALTH_INSIGHTS[0].readTime}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1D191A] group-hover:text-[#BC102A] transition-colors leading-snug">
                    {HEALTH_INSIGHTS[0].title}
                  </h3>
                  <p className="mt-3 text-sm text-[#5C5556] leading-relaxed">
                    {HEALTH_INSIGHTS[0].excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A]">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </article>

            {/* Two Supporting Editorial Articles */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {HEALTH_INSIGHTS.slice(1).map((article) => (
                <article
                  key={article.slug}
                  onClick={() => onNavigate(`/insights/${article.slug}`)}
                  className="flex-1 bg-white rounded-3xl overflow-hidden border border-[#1D191A]/8 grid grid-cols-1 sm:grid-cols-12 group cursor-pointer"
                >
                  <div className="sm:col-span-5 min-h-[180px] overflow-hidden">
                    <ClinicalImage
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-[#5C5556] mb-2">
                        <span className="font-semibold text-[#BC102A]">{article.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#1D191A] group-hover:text-[#BC102A] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#5C5556] leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A]">
                      <span>Read More</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 11: YOUR VISIT GUIDE (ETHICAL PATIENT INFORMATION BAND)
      ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                Your Visit Guide
              </p>
              <h2 className="font-display text-[clamp(1.8rem,2.8vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                Everything You Need for a Smooth Diagnostic Visit.
              </h2>
              <p className="font-editorial italic text-base text-[#5C5556] leading-relaxed">
                Clear preparation steps, transparent Indian Rupee billing, and organised digital reporting from the moment you step in.
              </p>
              <div className="rounded-2xl overflow-hidden aspect-[16/10] border border-[#1D191A]/8">
                <ClinicalImage
                  src={IMAGES.centreReception}
                  alt="Welcoming diagnostic centre lounge in Bengaluru"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {VISIT_GUIDE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#F5F5F5] border border-[#1D191A]/8 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#BCB166] tracking-wide mb-2">
                      {item.label}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#1D191A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 12: FREQUENTLY ASKED QUESTIONS — TWO-COLUMN ACCORDION
      ===================================================================== */}
      <section id="faqs" className="py-20 lg:py-28 bg-[#F5F5F5]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
                  Frequently Asked Questions
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#1D191A]">
                  Questions Before Your Visit?
                </h2>
                <p className="mt-3 text-sm text-[#5C5556] leading-relaxed">
                  Straightforward answers on fasting, prescriptions, Indian Rupee tariffs, home collection, and report access.
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#1D191A]/8 bg-white">
                <ClinicalImage
                  src={IMAGES.ecgMonitoring}
                  alt="Indian clinical staff preparing diagnostic cardiac monitoring equipment"
                  className="w-full h-full object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('home-booking')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
              >
                <span>Still have a question? Enquire with our desk</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-8 bg-white rounded-3xl border border-[#1D191A]/8 px-6 sm:px-8 divide-y divide-[#1D191A]/10">
              {HOME_FAQS.map((faq, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="font-display text-[15px] sm:text-base font-semibold text-[#1D191A] group-hover:text-[#BC102A] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#BC102A] transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {open && (
                      <p className="mt-3 text-sm text-[#5C5556] leading-[1.7] pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 13: FINAL CONVERSION BAND — DEEP CRIMSON & WHITE FORM PANEL
      ===================================================================== */}
      <section id="home-booking" className="relative py-20 lg:py-28 bg-[#BC102A] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#FF876F]/25 blur-3xl pointer-events-none"
        />

        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Crimson Editorial Message & Curved Patient-Care Image */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BCB166]">
                Schedule Your Diagnostic Visit
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                Take the Next Step Towards Better Health.
              </h2>
              <p className="text-[15px] leading-[1.7] text-white/85 max-w-lg">
                Connect with our Indiranagar care team to enquire about blood labs, ultrasound, digital X-ray, ECG, TMT, preventive health packages in ₹, or physician consultations.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={CENTRE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FF876F]" aria-hidden="true" />
                  <span>Call {CENTRE_INFO.phoneDisplay}</span>
                </a>
                <span className="text-xs text-white/75 tabular-nums">
                  {CENTRE_INFO.hoursWeekday}
                </span>
              </div>

              <div className="pt-2">
                <div className="rounded-tr-[88px] rounded-bl-[64px] rounded-tl-2xl rounded-br-2xl overflow-hidden border border-white/20 aspect-[16/9]">
                  <ClinicalImage
                    src={IMAGES.patientCare}
                    alt="Indian healthcare coordinator welcoming patients at Pranava Diagnostics"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Overlapping White Appointment Form Panel */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#1D191A] rounded-[28px] p-7 sm:p-9 shadow-[0_28px_64px_-24px_rgba(35,4,10,0.45)]">
                <div className="mb-6">
                  <h3 className="font-display text-xl font-bold text-[#1D191A]">
                    Request an Appointment
                  </h3>
                  <p className="text-xs text-[#5C5556] mt-1">
                    Our reception coordinator will call back to confirm your preferred slot and exact ₹ tariff.
                  </p>
                </div>
                <AppointmentForm
                  defaultService={defaultService}
                  onSubmitted={onAppointmentSubmit}
                  compact
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
