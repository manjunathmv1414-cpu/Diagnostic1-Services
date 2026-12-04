import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Train,
} from 'lucide-react';
import { ClinicalImage } from '../components/ClinicalImage';
import { AppointmentForm, AppointmentSubmission } from '../components/AppointmentForm';
import { CalibrationRule } from '../components/MedicalGraphics';
import {
  ArticleItem,
  CENTRE_INFO,
  DEPARTMENTS,
  FACILITY_GALLERY,
  HEALTH_INSIGHTS,
  HEALTH_PACKAGES,
  IMAGES,
  formatInr,
} from '../data/diagnosticsData';

interface NavProps {
  onNavigate: (route: string, preselectService?: string) => void;
}

/* ============================================================================
   PAGE: ABOUT US
============================================================================ */
export function AboutPage({ onNavigate }: NavProps) {
  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                About Pranava Diagnostics
              </p>
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
                Designed Around Clarity, Respect, and Clinical Precision.
              </h1>
              <p className="font-editorial italic text-lg text-[#5C5556] leading-relaxed">
                “Good diagnostics begin well before a sample is analysed—they begin with how calmly a patient is welcomed and guided.”
              </p>
              <p className="text-[15px] text-[#5C5556] leading-[1.75]">
                Located on 100 Feet Road in Indiranagar, Bengaluru, Pranava Diagnostics brings pathology laboratories, ultrasound sonography, digital X-ray, non-invasive cardiac testing, and preventive doctor consultations together under one organised roof.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-tl-[110px] rounded-tr-3xl rounded-b-3xl overflow-hidden aspect-[16/10] border border-[#1D191A]/8">
                <ClinicalImage
                  src={IMAGES.centreReception}
                  alt="Pranava Diagnostics sunlit reception and waiting lounge in Indiranagar, Bengaluru"
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              index: '01',
              title: 'Our Mission',
              body: 'To deliver dependable diagnostic investigations and preventive health screening in a calm, transparent Indian clinical setting where patients understand every step and every Rupee billed.',
            },
            {
              index: '02',
              title: 'Clinical Approach',
              body: 'Every workflow—from barcoded venous sample handling and private sonography suites to supervised treadmill stress monitoring—follows disciplined clinical hygiene and structured verification.',
            },
            {
              index: '03',
              title: 'Patient Accessibility',
              body: 'Early-morning 7:00 AM openings, senior-friendly ground-level corridors, optional home blood collection across Bengaluru, and clear digital reporting make preventive care practical.',
            },
          ].map((block) => (
            <div
              key={block.index}
              className="bg-white rounded-3xl p-7 border border-[#1D191A]/8 space-y-3"
            >
              <span className="text-xs font-semibold text-[#BCB166] tabular-nums">{block.index}</span>
              <h2 className="font-display text-xl font-bold text-[#1D191A]">{block.title}</h2>
              <p className="text-sm text-[#5C5556] leading-relaxed">{block.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#5D0816] text-white rounded-[32px] p-8 sm:p-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BCB166]">
              Our Facilities & Clinical Team
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Qualified Technologists, Pathologists & Consulting Physicians.
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Our multidisciplinary centre is staffed by trained phlebotomists, radiographers, cardiac technologists, and reporting clinicians who collaborate closely to support your treating physician.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/departments')}
                className="px-5 py-3 rounded-xl bg-white text-[#BC102A] text-xs font-semibold hover:bg-[#F5F5F5] transition-colors cursor-pointer"
              >
                Explore Departments
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact#appointment-form')}
                className="px-5 py-3 rounded-xl border border-white/25 text-white text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              >
                Schedule a Visit
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {FACILITY_GALLERY.slice(1, 5).map((item) => (
              <div key={item.id} className="rounded-2xl overflow-hidden aspect-[4/3] border border-white/15">
                <ClinicalImage src={item.image} alt={item.imageAlt} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE: HEALTH PACKAGES CATALOGUE (INR ₹)
============================================================================ */
export function HealthPackagesPage({ onNavigate }: NavProps) {
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const categories = ['All', ...HEALTH_PACKAGES.map((p) => p.category)];

  const visiblePackages =
    selectedCat === 'All'
      ? HEALTH_PACKAGES
      : HEALTH_PACKAGES.filter((p) => p.category === selectedCat);

  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
                Preventive Healthcare Catalogue · Tariffs in INR (₹)
              </p>
              <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
                Preventive Health Packages Built for Routine Clarity.
              </h1>
              <p className="text-[15px] text-[#5C5556] leading-relaxed max-w-xl">
                Compare our structured health screening panels transparently in Indian Rupees. Morning home blood collection is complimentary on packages above ₹1,500.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden aspect-[4/3] border border-[#1D191A]/8">
                <ClinicalImage
                  src={IMAGES.doctorConsultation}
                  alt="Indian physician explaining preventive health check-up packages to an Indian couple"
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-[#BC102A] text-white'
                    : 'bg-[#F5F5F5] text-[#1D191A] hover:bg-[#1D191A]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        {visiblePackages.map((pkg, idx) => (
          <article
            key={pkg.id}
            className="bg-white rounded-[32px] border border-[#1D191A]/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-4 min-h-[260px]">
              <ClinicalImage src={pkg.image} alt={pkg.imageAlt} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-[#1D191A]/10">
                  <div>
                    <span className="text-xs font-semibold text-[#BCB166] tabular-nums">
                      0{idx + 1} · {pkg.parameterCount} · {pkg.fastingRequired}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#1D191A] mt-1">
                      {pkg.name}
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="font-display text-3xl font-bold text-[#BC102A] tabular-nums">
                      {formatInr(pkg.tariffInr)}
                    </span>
                    <p className="text-[11px] text-[#5C5556]">Indicative INR tariff</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-[#5C5556] leading-relaxed">{pkg.summary}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pkg.includedGroups.map((grp) => (
                    <div key={grp.groupName}>
                      <h3 className="text-xs font-semibold text-[#BC102A] mb-2">{grp.groupName}</h3>
                      <ul className="space-y-1.5">
                        {grp.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[#1D191A]">
                            <Check className="w-3.5 h-3.5 text-[#F85163] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[#1D191A]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#5C5556]">
                  <span className="font-semibold text-[#1D191A]">Preparation:</span> {pkg.preparation[0]}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(
                      '/contact#appointment-form',
                      `${pkg.name} — ${formatInr(pkg.tariffInr)}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Book {pkg.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}

        <p className="text-xs text-[#5C5556] text-center pt-2">
          Note: All preventive tariffs are listed in Indian Rupees (₹) for transparency. Individual medical suitability is always confirmed at reception or with your doctor.
        </p>
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE: DEPARTMENTS DIRECTORY
============================================================================ */
export function DepartmentsPage({ onNavigate }: NavProps) {
  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
              Clinical Departments
            </p>
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
              Four Core Diagnostic & Consultation Departments.
            </h1>
            <p className="text-[15px] text-[#5C5556] leading-relaxed">
              Each department coordinates dedicated instrumentation, qualified technologists, and reporting clinicians to support timely diagnostic insight.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/doctors')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1D191A] hover:bg-[#BC102A] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer self-start lg:self-auto"
          >
            <span>Doctor Consultation Guide</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="py-16 max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
        {DEPARTMENTS.map((dept, idx) => (
          <div
            key={dept.id}
            className="bg-white rounded-[32px] border border-[#1D191A]/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className={`lg:col-span-5 min-h-[280px] ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
              <ClinicalImage src={dept.image} alt={dept.imageAlt} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <span className="text-xs font-semibold text-[#BCB166] tabular-nums">
                    Department 0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[#BC102A] tabular-nums">
                    Consultation Fee: {formatInr(dept.consultationFeeInr)}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D191A]">
                  {dept.name}
                </h2>
                <p className="mt-3 text-sm text-[#5C5556] leading-relaxed">{dept.overview}</p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-semibold text-[#1D191A] mb-2">Facilities</h3>
                    <ul className="space-y-1.5 text-xs text-[#5C5556]">
                      {dept.facilities.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#BC102A] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#1D191A] mb-2">Key Focus Areas</h3>
                    <ul className="space-y-1.5 text-xs text-[#5C5556]">
                      {dept.keyFocusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#BCB166] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#1D191A]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#5C5556] tabular-nums">{dept.timings}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact#appointment-form', 'Doctor Consultation (from ₹600)')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
                >
                  <span>Enquire for Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE: DOCTOR CONSULTATION
============================================================================ */
export function DoctorsPage({ onNavigate }: NavProps) {
  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
              Doctor Consultation · Indiranagar
            </p>
            <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
              Unhurried Clinical Guidance Connected to Your Reports.
            </h1>
            <p className="text-[15px] text-[#5C5556] leading-[1.75]">
              Whether you need help selecting appropriate diagnostic tests before screening or want a physician to walk through your completed blood, ultrasound, or cardiac reports in plain language, our consultation desks are available by appointment.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact#appointment-form', 'Doctor Consultation (from ₹600)')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-xs font-semibold text-[#1D191A] tabular-nums">
                Consultation Fees: ₹600 – ₹800
              </span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] border border-[#1D191A]/8">
              <ClinicalImage
                src={IMAGES.doctorConsultation}
                alt="Senior Indian physician consulting with patients over preventive health reports"
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D191A]">
            Consultation Availability by Department
          </h2>
          <p className="text-sm text-[#5C5556] mt-2">
            To maintain accurate clinical rosters, our reception desk confirms the exact attending specialist on duty and available consultation slot when you enquire.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-3xl p-7 border border-[#1D191A]/8 flex flex-col justify-between space-y-5"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h3 className="font-display text-xl font-bold text-[#1D191A]">{dept.name}</h3>
                  <span className="font-display text-lg font-bold text-[#BC102A] tabular-nums whitespace-nowrap">
                    {formatInr(dept.consultationFeeInr)}
                  </span>
                </div>
                <p className="text-sm text-[#5C5556] leading-relaxed">{dept.overview}</p>
                <p className="text-xs text-[#1D191A] mt-4 tabular-nums">
                  <span className="font-semibold">Schedule:</span> {dept.timings}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/contact#appointment-form', 'Doctor Consultation (from ₹600)')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
              >
                <span>Check Attending Doctor & Book Slot</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE: HEALTH INSIGHTS LISTING & ARTICLE READER
============================================================================ */
export function InsightsListPage({ onNavigate }: NavProps) {
  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-3">
            Patient Information & Health Insights
          </p>
          <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
            Responsible Guides to Understanding Diagnostics.
          </h1>
          <p className="mt-4 text-[15px] text-[#5C5556] leading-relaxed">
            Plain-language educational articles created to help patients prepare smoothly for tests and have more informed conversations with their physicians.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
        {HEALTH_INSIGHTS.map((article) => (
          <article
            key={article.slug}
            onClick={() => onNavigate(`/insights/${article.slug}`)}
            className="bg-white rounded-3xl border border-[#1D191A]/8 overflow-hidden grid grid-cols-1 lg:grid-cols-12 group cursor-pointer"
          >
            <div className="lg:col-span-5 min-h-[240px] overflow-hidden">
              <ClinicalImage
                src={article.image}
                alt={article.imageAlt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5556] mb-3">
                  <span className="font-semibold text-[#BC102A]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#1D191A] group-hover:text-[#BC102A] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm text-[#5C5556] leading-relaxed">{article.excerpt}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A]">
                <span>Read Full Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export function InsightArticlePage({
  article,
  onNavigate,
}: {
  article: ArticleItem;
  onNavigate: (route: string) => void;
}) {
  return (
    <article className="pb-24">
      <header className="py-12 lg:py-16 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-5">
          <button
            type="button"
            onClick={() => onNavigate('/insights')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Health Insights</span>
          </button>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5556]">
            <span className="font-semibold text-[#BC102A]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.12] text-[#1D191A]">
            {article.title}
          </h1>
          <p className="text-base text-[#5C5556] leading-relaxed">{article.excerpt}</p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-10 space-y-8">
        <div className="rounded-3xl overflow-hidden aspect-[16/9] border border-[#1D191A]/8">
          <ClinicalImage src={article.image} alt={article.imageAlt} className="w-full h-full object-cover" priority />
        </div>

        <div className="space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1D191A]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="text-[15px] text-[#5C5556] leading-[1.8]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-white border border-[#1D191A]/10 space-y-3">
          <p className="text-xs text-[#5C5556] leading-relaxed">{article.reviewedNote}</p>
          <CalibrationRule className="w-40 h-3" />
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/health-packages')}
              className="text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] cursor-pointer"
            >
              Explore Preventive Health Packages (₹)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact#appointment-form')}
              className="text-xs font-semibold text-[#1D191A] hover:text-[#BC102A] cursor-pointer"
            >
              Schedule a Visit
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
   PAGE: CONTACT US
============================================================================ */
export function ContactPage({
  defaultService,
  onAppointmentSubmit,
}: {
  defaultService?: string;
  onAppointmentSubmit: (submission: AppointmentSubmission) => void;
}) {
  return (
    <div className="pb-24">
      <section className="py-14 lg:py-20 bg-white border-b border-[#1D191A]/8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">
            Contact & Appointment Enquiries
          </p>
          <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#1D191A]">
            Visit Our Indiranagar Centre or Enquire Online.
          </h1>
          <p className="text-[15px] text-[#5C5556] leading-relaxed">
            Reach out for blood lab tests, ultrasound, digital X-ray, ECG, TMT, preventive health packages in Indian Rupees, or morning home blood collection across Bengaluru.
          </p>
        </div>
      </section>

      <section id="appointment-form" className="py-16 max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Centre Details & Directions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-[#1D191A]/8 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#1D191A]">
                Bengaluru Centre Details
              </h2>

              <div className="space-y-4 text-sm text-[#5C5556]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#BC102A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1D191A]">{CENTRE_INFO.brandName}</p>
                    <p>{CENTRE_INFO.addressLine1}</p>
                    <p>{CENTRE_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-[#BC102A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1D191A]">Metro & Transport</p>
                    <p>{CENTRE_INFO.landmark}</p>
                    <p className="text-xs mt-1">Basement patient parking & wheelchair ramp available.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#BC102A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1D191A]">Direct Helpline</p>
                    <a href={CENTRE_INFO.phoneHref} className="text-[#BC102A] font-semibold tabular-nums block">
                      {CENTRE_INFO.phoneDisplay}
                    </a>
                    <p className="text-xs tabular-nums">Home Collection Desk: {CENTRE_INFO.mobileDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#BC102A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1D191A]">Email</p>
                    <a href={`mailto:${CENTRE_INFO.email}`} className="hover:text-[#BC102A]">
                      {CENTRE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#BC102A] shrink-0 mt-1" aria-hidden="true" />
                  <div className="tabular-nums">
                    <p className="font-semibold text-[#1D191A]">Operating Hours</p>
                    <p>{CENTRE_INFO.hoursWeekday}</p>
                    <p>{CENTRE_INFO.hoursSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Embedded Location Preview */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#1D191A]/8">
              <div className="aspect-[16/9]">
                <ClinicalImage
                  src={IMAGES.centreReception}
                  alt="Pranava Diagnostics Indiranagar reception interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="text-xs text-[#5C5556]">
                  <p className="font-semibold text-[#1D191A]">100 Feet Road, Indiranagar</p>
                  <p>Bengaluru · Karnataka 560038</p>
                </div>
                <a
                  href="https://maps.google.com/?q=100+Feet+Road+Indiranagar+Bengaluru+560038"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#BC102A] hover:text-[#7B091B] whitespace-nowrap"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Full Appointment Form */}
          <div className="lg:col-span-7 bg-white rounded-[32px] p-7 sm:p-10 border border-[#1D191A]/8">
            <h2 className="font-display text-2xl font-bold text-[#1D191A]">
              Book Your Diagnostic Appointment
            </h2>
            <p className="text-sm text-[#5C5556] mt-1.5 mb-6">
              Submit your preferred service and date below. Our coordinator confirms your slot and exact ₹ tariff over a quick call.
            </p>
            <AppointmentForm defaultService={defaultService} onSubmitted={onAppointmentSubmit} />
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   PAGE: APPOINTMENT CONFIRMATION
============================================================================ */
export function ConfirmationPage({
  submission,
  onNavigate,
}: {
  submission: AppointmentSubmission | null;
  onNavigate: (route: string) => void;
}) {
  return (
    <section className="py-20 max-w-2xl mx-auto px-5 sm:px-8">
      <div className="bg-white rounded-[32px] border border-[#1D191A]/10 p-8 sm:p-10 space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#BC102A]/10 text-[#BC102A] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A] mb-2">
            Appointment Enquiry Received
          </p>
          <h1 className="font-display text-3xl font-bold text-[#1D191A]">
            Thank You{submission ? `, ${submission.name}` : ''}.
          </h1>
          <p className="mt-2 text-sm text-[#5C5556] leading-relaxed">
            Our Indiranagar reception desk has logged your enquiry and will call you during operating hours to confirm your exact slot, preparation instructions, and INR (₹) tariff.
          </p>
        </div>

        {submission && (
          <dl className="rounded-2xl bg-[#F5F5F5] border border-[#1D191A]/8 p-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#5C5556]">Reference ID</dt>
              <dd className="font-semibold text-[#BC102A] tabular-nums">{submission.referenceId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#5C5556]">Service Requested</dt>
              <dd className="font-semibold text-[#1D191A] text-right">{submission.service}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#5C5556]">Preferred Date</dt>
              <dd className="font-semibold text-[#1D191A] tabular-nums">{submission.preferredDate}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#5C5556]">Visit Mode</dt>
              <dd className="font-semibold text-[#1D191A]">{submission.visitMode}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#5C5556]">Contact Phone</dt>
              <dd className="font-semibold text-[#1D191A] tabular-nums">{submission.phone}</dd>
            </div>
          </dl>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-5 py-3 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Return to Homepage
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/health-packages')}
            className="px-5 py-3 rounded-xl border border-[#1D191A]/15 text-[#1D191A] hover:bg-[#F5F5F5] text-xs font-semibold transition-colors cursor-pointer"
          >
            Browse Health Packages
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   PAGE: PRIVACY POLICY, TERMS & 404
============================================================================ */
export function LegalPage({
  type,
  onNavigate,
}: {
  type: 'privacy' | 'terms';
  onNavigate: (route: string) => void;
}) {
  const isPrivacy = type === 'privacy';
  return (
    <section className="py-16 lg:py-20 max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BC102A] cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <h1 className="font-display text-3xl font-bold text-[#1D191A]">
        {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      </h1>

      <div className="bg-white rounded-3xl border border-[#1D191A]/8 p-7 sm:p-9 space-y-5 text-sm text-[#5C5556] leading-[1.75]">
        {isPrivacy ? (
          <>
            <p>
              {CENTRE_INFO.brandName} respects patient privacy and confidentiality. Information submitted through our website appointment enquiry form (name, phone number, requested service, and preferred date) is used exclusively to coordinate your diagnostic visit.
            </p>
            <p>
              We intentionally avoid collecting sensitive clinical histories through general web enquiry forms. Diagnostic reports are released solely to the patient or authorised recipient upon verification.
            </p>
            <p>
              For privacy enquiries or data deletion requests, contact us at {CENTRE_INFO.email} or call {CENTRE_INFO.phoneDisplay}.
            </p>
          </>
        ) : (
          <>
            <p>
              All diagnostic tariffs shown on this website are indicative amounts in Indian Rupees (₹) and are confirmed at our reception desk prior to testing based on the exact prescription or preventive panel chosen.
            </p>
            <p>
              Educational articles on this website are intended for general awareness and do not substitute for personal medical advice, diagnosis, or treatment by a qualified doctor.
            </p>
            <p>
              In full compliance with the Pre-Conception and Pre-Natal Diagnostic Techniques (PCPNDT) Act, obstetric ultrasound examinations require a valid physician referral and patient government photo ID. Pre-natal sex determination is strictly prohibited.
            </p>
          </>
        )}
      </div>
    </section>
  );
}

export function NotFoundPage({ onNavigate }: NavProps) {
  return (
    <section className="py-24 max-w-xl mx-auto px-5 text-center space-y-5">
      <p className="text-xs font-semibold tracking-[0.14em] text-[#BC102A]">Page Not Found · 404</p>
      <h1 className="font-display text-3xl font-bold text-[#1D191A]">
        We could not locate that page.
      </h1>
      <p className="text-sm text-[#5C5556]">
        Return to the Pranava Diagnostics homepage or explore our diagnostic services and preventive health packages.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="px-5 py-3 rounded-xl bg-[#BC102A] text-white text-xs font-semibold cursor-pointer"
        >
          Go to Homepage
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/contact')}
          className="px-5 py-3 rounded-xl border border-[#1D191A]/15 text-[#1D191A] text-xs font-semibold cursor-pointer"
        >
          Contact Desk
        </button>
      </div>
    </section>
  );
}
