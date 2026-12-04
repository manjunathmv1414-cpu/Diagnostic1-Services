import { useState, useEffect, FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CENTRE_INFO, DIAGNOSTIC_SERVICES, HEALTH_PACKAGES, formatInr } from '../data/diagnosticsData';

export interface AppointmentSubmission {
  referenceId: string;
  name: string;
  phone: string;
  service: string;
  preferredDate: string;
  visitMode: 'At Indiranagar Centre' | 'Home Blood Collection';
  message: string;
}

interface AppointmentFormProps {
  defaultService?: string;
  onSubmitted: (submission: AppointmentSubmission) => void;
  compact?: boolean;
}

export function AppointmentForm({ defaultService, onSubmitted, compact = false }: AppointmentFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || 'Blood Labs');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [visitMode, setVisitMode] = useState<'At Indiranagar Centre' | 'Home Blood Collection'>('At Indiranagar Centre');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const serviceOptions = [
    ...DIAGNOSTIC_SERVICES.map((s) => `${s.name} (from ${formatInr(s.startingTariffInr)})`),
    ...HEALTH_PACKAGES.map((p) => `${p.name} — ${formatInr(p.tariffInr)}`),
    'Doctor Consultation (from ₹600)',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setError('Please enter your full name so our care team can address you properly.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setError('Please enter a valid 10-digit Indian mobile or landline number.');
      return;
    }
    if (!preferredDate) {
      setError('Please choose a preferred appointment date.');
      return;
    }

    const randomCode = Math.floor(100 + Math.random() * 900);
    const referenceId = `PRN-${preferredDate.replace(/-/g, '').slice(2)}-${randomCode}`;

    onSubmitted({
      referenceId,
      name: trimmedName,
      phone: phone.trim(),
      service,
      preferredDate,
      visitMode,
      message: message.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#BC102A]/8 border border-[#BC102A]/20 text-sm text-[#7B091B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#BC102A]" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="appt-name" className="block text-xs font-semibold text-[#1D191A] mb-1.5">
            Patient Name
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Ananya Deshpande"
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/12 text-sm text-[#1D191A] placeholder:text-[#5C5556]/60 focus:bg-white focus:border-[#BC102A] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="appt-phone" className="block text-xs font-semibold text-[#1D191A] mb-1.5">
            Phone Number (+91)
          </label>
          <input
            id="appt-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 00000"
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/12 text-sm text-[#1D191A] tabular-nums placeholder:text-[#5C5556]/60 focus:bg-white focus:border-[#BC102A] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="appt-service" className="block text-xs font-semibold text-[#1D191A] mb-1.5">
            Service or Package Required
          </label>
          <select
            id="appt-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/12 text-sm text-[#1D191A] focus:bg-white focus:border-[#BC102A] transition-colors"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="appt-date" className="block text-xs font-semibold text-[#1D191A] mb-1.5">
            Preferred Date
          </label>
          <input
            id="appt-date"
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/12 text-sm text-[#1D191A] tabular-nums focus:bg-white focus:border-[#BC102A] transition-colors"
          />
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold text-[#1D191A] mb-1.5">
          Visit Preference
        </span>
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/8">
          {(['At Indiranagar Centre', 'Home Blood Collection'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setVisitMode(mode)}
              className={`py-2.5 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap truncate cursor-pointer ${
                visitMode === mode
                  ? 'bg-white text-[#BC102A] shadow-sm'
                  : 'text-[#5C5556] hover:text-[#1D191A]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
        {visitMode === 'Home Blood Collection' && (
          <p className="text-xs text-[#5C5556] mt-1.5">
            Morning home collection across Bengaluru: {formatInr(CENTRE_INFO.homeCollectionFeeInr)} fee (waived on blood bookings above {formatInr(CENTRE_INFO.homeCollectionWaiverInr)}).
          </p>
        )}
      </div>

      <div>
        <label htmlFor="appt-message" className="block text-xs font-semibold text-[#1D191A] mb-1.5">
          Preferred Time or Note (Optional)
        </label>
        <textarea
          id="appt-message"
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g., Morning fasting slot around 8:00 AM. Avoid sharing sensitive medical history here."
          className="w-full px-4 py-3 rounded-xl bg-[#F5F5F5] border border-[#1D191A]/12 text-sm text-[#1D191A] placeholder:text-[#5C5556]/60 focus:bg-white focus:border-[#BC102A] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#BC102A] hover:bg-[#9E0D23] text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        <span>Confirm Appointment Enquiry</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <div className="flex items-start gap-2 text-[12px] text-[#5C5556] leading-relaxed">
        <CheckCircle2 className="w-3.5 h-3.5 text-[#BCB166] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          Your details are used solely to coordinate your diagnostic appointment and confirm tariffs in ₹. Please do not share sensitive clinical diagnoses in this enquiry form.
        </span>
      </div>
    </form>
  );
}
