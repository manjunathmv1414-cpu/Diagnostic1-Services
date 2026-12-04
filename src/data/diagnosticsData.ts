import heroDiagnosticsImg from '../assets/images/indian_hero_diagnostics_1795601541469.jpg';
import centreReceptionImg from '../assets/images/indian_centre_reception_1795601539602.jpg';
import bloodLabImg from '../assets/images/indian_blood_laboratory_1795601541930.jpg';
import ultrasoundSuiteImg from '../assets/images/indian_ultrasound_suite_1795601543095.jpg';
import digitalXrayImg from '../assets/images/indian_digital_xray_1795601545942.jpg';
import ecgMonitoringImg from '../assets/images/indian_ecg_monitoring_1795601542748.jpg';
import tmtCardiacImg from '../assets/images/indian_tmt_cardiac_1795601545139.jpg';
import doctorConsultationImg from '../assets/images/indian_doctor_consultation_1795601547073.jpg';
import patientCareImg from '../assets/images/indian_patient_care_1795601548284.jpg';

export interface DiagnosticTestItem {
  name: string;
  category: string;
  tariffInr: number;
  preparation: string;
  reportingWindow: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface DiagnosticService {
  id: string;
  slug: string;
  route: string;
  index: string;
  name: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  startingTariffInr: number;
  tariffNote: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  typicalDuration: string;
  reportingTime: string;
  prescriptionNote: string;
  preparationSteps: string[];
  availableTests: DiagnosticTestItem[];
  faqs: ServiceFaq[];
  editorialTheme: 'lab' | 'ultrasound' | 'xray' | 'ecg' | 'tmt' | 'packages' | 'consultation';
}

export interface HealthPackage {
  id: string;
  name: string;
  category: 'General Health Check-up' | 'Basic Health Screening' | 'Comprehensive Health Check-up' | 'Preventive Health Assessment';
  tariffInr: number;
  parameterCount: string;
  fastingRequired: string;
  idealFor: string;
  summary: string;
  includedGroups: {
    groupName: string;
    items: string[];
  }[];
  preparation: string[];
  image: string;
  imageAlt: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  shortDesc: string;
  overview: string;
  consultationFeeInr: number;
  timings: string;
  facilities: string[];
  keyFocusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface ArticleItem {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedDate: string;
  image: string;
  imageAlt: string;
  reviewedNote: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const IMAGES = {
  heroDiagnostics: heroDiagnosticsImg,
  centreReception: centreReceptionImg,
  bloodLab: bloodLabImg,
  ultrasoundSuite: ultrasoundSuiteImg,
  digitalXray: digitalXrayImg,
  ecgMonitoring: ecgMonitoringImg,
  tmtCardiac: tmtCardiacImg,
  doctorConsultation: doctorConsultationImg,
  patientCare: patientCareImg,
} as const;

export const CENTRE_INFO = {
  brandName: 'Pranava Diagnostics',
  descriptor: 'Diagnostics & Preventive Healthcare',
  addressLine1: 'No. 428, 100 Feet Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
  landmark: 'Near Indiranagar Metro Station (Exit B), 400 metres towards 12th Main',
  phoneDisplay: '+91 80 4128 7400',
  phoneHref: 'tel:+918041287400',
  mobileDisplay: '+91 98450 61204',
  email: 'care@pranavadiagnostics.in',
  hoursWeekday: 'Mon – Sat: 7:00 AM – 8:00 PM',
  hoursSunday: 'Sunday: 7:30 AM – 2:00 PM',
  homeCollectionFeeInr: 150,
  homeCollectionWaiverInr: 1500,
  paymentModes: 'UPI, RuPay, Credit & Debit Cards, Cash, and Corporate Health Vouchers',
};

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    id: 'blood-labs',
    slug: 'blood-labs',
    route: '/services/blood-labs',
    index: '01',
    name: 'Blood Labs',
    shortTitle: 'Blood Labs & Pathology',
    tagline: 'Structured clinical pathology, biochemistry, and preventive blood testing.',
    summary: 'Routine hematology, metabolic profiles, thyroid panels, HbA1c, vitamin screening, and organised sample collection.',
    description:
      'Our clinical laboratory handles routine and specialised blood investigations using automated biochemistry and hematology workflows. Trained phlebotomists prioritise patient comfort during in-centre visits as well as scheduled home sample collection across Bengaluru.',
    startingTariffInr: 300,
    tariffNote: 'Indicative tariffs per test; home collection ₹150 (waived on orders above ₹1,500).',
    image: IMAGES.bloodLab,
    imageAlt: 'Indian laboratory technologist handling labelled blood sample vials next to an automated clinical analyser',
    secondaryImage: IMAGES.heroDiagnostics,
    secondaryImageAlt: 'Indian diagnostic doctors reviewing clinical test findings on a workstation monitor',
    typicalDuration: '10–15 minutes for sample collection',
    reportingTime: 'Same evening for routine panels; 24–48 hours for specialised assays',
    prescriptionNote: 'A doctor’s prescription is helpful for clinical correlation; routine wellness panels can also be enquired directly.',
    preparationSteps: [
      'For fasting blood glucose or lipid profile, fast for 10–12 hours prior to sample collection. Plain water is permitted.',
      'Continue regular prescribed medicines unless your physician advises holding a specific morning dose.',
      'Carry any previous laboratory reports so clinicians can review trends over time.',
      'Wear loose-sleeved attire for comfortable venous sample collection.',
    ],
    availableTests: [
      { name: 'Complete Blood Count (CBC)', category: 'Hematology', tariffInr: 350, preparation: 'No fasting required', reportingWindow: 'Same day (4–6 hrs)' },
      { name: 'Fasting Blood Sugar (FBS) & PPBS', category: 'Diabetes Care', tariffInr: 300, preparation: '10–12 hrs fasting', reportingWindow: 'Same day' },
      { name: 'HbA1c (Glycated Haemoglobin)', category: 'Diabetes Care', tariffInr: 550, preparation: 'No fasting required', reportingWindow: 'Same day' },
      { name: 'Lipid Profile (Complete)', category: 'Cardiac & Metabolic', tariffInr: 650, preparation: '10–12 hrs overnight fasting', reportingWindow: 'Same day' },
      { name: 'Thyroid Profile (T3, T4, TSH)', category: 'Endocrinology', tariffInr: 700, preparation: 'Morning sample preferred', reportingWindow: 'Same day' },
      { name: 'Liver Function Test (LFT)', category: 'Biochemistry', tariffInr: 750, preparation: '8–10 hrs fasting advised', reportingWindow: 'Same day' },
      { name: 'Kidney Function Test (KFT / RFT)', category: 'Biochemistry', tariffInr: 750, preparation: 'No strict fasting', reportingWindow: 'Same day' },
      { name: 'Vitamin D (25-OH) & Vitamin B12 Combo', category: 'Nutritional', tariffInr: 1450, preparation: 'No fasting required', reportingWindow: 'Within 24 hrs' },
      { name: 'Iron Studies & Ferritin', category: 'Hematology', tariffInr: 950, preparation: 'Morning fasting sample', reportingWindow: 'Same day' },
    ],
    faqs: [
      {
        question: 'Can I drink water before a fasting blood test?',
        answer: 'Yes. Drinking plain water is encouraged as staying hydrated makes blood collection easier. Avoid tea, coffee, milk, fruit juice, or chewing gum during the fasting period.',
      },
      {
        question: 'Is home blood sample collection available?',
        answer: 'Yes, home phlebotomy slots are available across Indiranagar and nearby Bengaluru neighbourhoods from 6:30 AM to 11:30 AM. A nominal ₹150 collection charge applies and is waived for bookings above ₹1,500.',
      },
      {
        question: 'How will I receive my blood test reports?',
        answer: 'Digital reports are shared via registered email and WhatsApp/SMS notification once verified, and printed copies can be collected at our reception desk.',
      },
    ],
    editorialTheme: 'lab',
  },
  {
    id: 'ultrasound',
    slug: 'ultrasound',
    route: '/services/ultrasound',
    index: '02',
    name: 'Ultrasound',
    shortTitle: 'Ultrasound & Sonography',
    tagline: 'Calm, radiation-free diagnostic sonography in private imaging suites.',
    summary: 'Abdominal, pelvic, obstetric, thyroid, soft-tissue, and colour Doppler ultrasound examinations by clinical radiologists.',
    description:
      'Ultrasound imaging uses gentle high-frequency sound waves to visualise internal organs and blood flow in real time. Each suite at Pranava Diagnostics is designed for privacy, warmth, and clear patient communication throughout the scan.',
    startingTariffInr: 1100,
    tariffNote: 'Indicative tariffs in INR; final scan scope confirmed against clinician prescription.',
    image: IMAGES.ultrasoundSuite,
    imageAlt: 'Indian female radiologist conducting an ultrasound scan in a quiet private examination suite',
    secondaryImage: IMAGES.centreReception,
    secondaryImageAlt: 'Calm sunlit waiting lounge at Pranava Diagnostics Bengaluru',
    typicalDuration: '20–30 minutes depending on study',
    reportingTime: 'Same day report delivery (typically within 2–4 hours)',
    prescriptionNote: 'A valid doctor’s prescription and government photo ID are mandatory for obstetric ultrasound examinations under PCPNDT regulations.',
    preparationSteps: [
      'For Whole Abdomen scans, fast for 6–8 hours beforehand to minimise bowel gas interference.',
      'For Pelvic, KUB, or early pregnancy scans, drink 3–4 glasses of water 45–60 minutes before your slot so the bladder is comfortably full.',
      'Bring your doctor’s referral slip and any earlier ultrasound or CT reports for comparison.',
      'Inform our front desk if you prefer a female chaperone or have specific comfort needs.',
    ],
    availableTests: [
      { name: 'Ultrasound Whole Abdomen & Pelvis', category: 'General Sonography', tariffInr: 1200, preparation: '6 hrs fasting + full bladder', reportingWindow: '2–3 hrs' },
      { name: 'Ultrasound KUB (Kidney, Ureter, Bladder)', category: 'Urology', tariffInr: 1100, preparation: 'Full urinary bladder required', reportingWindow: '2–3 hrs' },
      { name: 'Thyroid / Neck High-Resolution USG', category: 'Small Parts', tariffInr: 1350, preparation: 'No special preparation', reportingWindow: 'Same day' },
      { name: 'Obstetric Growth & Anomaly Scan', category: 'Maternal Care', tariffInr: 1850, preparation: 'Prescription & Photo ID mandatory', reportingWindow: 'Same day' },
      { name: 'Carotid / Peripheral Colour Doppler', category: 'Vascular Doppler', tariffInr: 2200, preparation: 'Loose collar / comfortable clothing', reportingWindow: 'Same day' },
      { name: 'Musculoskeletal / Soft Tissue USG', category: 'Orthopaedic', tariffInr: 1500, preparation: 'No fasting required', reportingWindow: 'Same day' },
    ],
    faqs: [
      {
        question: 'Do I need an appointment for an ultrasound?',
        answer: 'Yes, scheduling in advance helps us allocate appropriate preparation guidance and minimise waiting time in our lounge.',
      },
      {
        question: 'Is a doctor’s prescription required for obstetric scans?',
        answer: 'Yes. In strict compliance with Indian PCPNDT regulations, obstetric scans require a signed doctor’s referral and valid patient government photo identification. Pre-natal sex determination is strictly prohibited and not performed.',
      },
      {
        question: 'Is ultrasound safe and painless?',
        answer: 'Diagnostic ultrasound does not use ionising radiation and is generally painless, involving only mild transducer pressure with warm acoustic gel.',
      },
    ],
    editorialTheme: 'ultrasound',
  },
  {
    id: 'x-ray',
    slug: 'x-ray',
    route: '/services/x-ray',
    index: '03',
    name: 'X-Ray',
    shortTitle: 'Digital X-Ray Radiography',
    tagline: 'Rapid digital radiography with streamlined patient positioning and clear imaging.',
    summary: 'Chest, spine, orthopaedic limb, joint, and abdominal digital X-rays performed by trained radiography technicians.',
    description:
      'Our digital radiography suite captures clear diagnostic X-ray images swiftly with structured radiation-safety protocols, protective shielding where appropriate, and rapid digital availability for your consulting doctor.',
    startingTariffInr: 450,
    tariffNote: 'Tariffs vary by single-view or multi-view study as requested by your doctor.',
    image: IMAGES.digitalXray,
    imageAlt: 'Indian radiographer calibrating a ceiling-mounted digital X-ray system in a spotless radiography suite',
    secondaryImage: IMAGES.heroDiagnostics,
    secondaryImageAlt: 'Clinical specialists examining radiographic scans on a high-resolution workstation',
    typicalDuration: '10–15 minutes',
    reportingTime: 'Film/digital image promptly; radiologist report within 2–4 hours',
    prescriptionNote: 'A clinician’s referral specifying the exact anatomical view is recommended.',
    preparationSteps: [
      'Remove metal jewellery, chains, watches, belt buckles, or metallic buttons over the area being imaged.',
      'Please inform the radiographer immediately if you are pregnant or suspect you might be pregnant.',
      'No fasting is required for standard chest, joint, or orthopaedic X-rays.',
      'Bring prior radiographs if monitoring fracture healing or chest recovery.',
    ],
    availableTests: [
      { name: 'Digital X-Ray Chest (PA View)', category: 'Thoracic', tariffInr: 450, preparation: 'Remove neck jewellery', reportingWindow: '2 hrs' },
      { name: 'X-Ray Cervical / Lumbar Spine (AP & Lat)', category: 'Spine', tariffInr: 750, preparation: 'No fasting required', reportingWindow: '2–4 hrs' },
      { name: 'X-Ray Knee / Shoulder / Ankle (2 Views)', category: 'Orthopaedic', tariffInr: 650, preparation: 'Comfortable clothing', reportingWindow: '2–4 hrs' },
      { name: 'X-Ray KUB (Abdomen)', category: 'Abdominal', tariffInr: 550, preparation: 'As advised by clinician', reportingWindow: '2–4 hrs' },
      { name: 'X-Ray PNS (Paranasal Sinuses)', category: 'ENT', tariffInr: 500, preparation: 'Remove earrings & glasses', reportingWindow: '2–4 hrs' },
    ],
    faqs: [
      {
        question: 'Can I walk in for a routine Chest X-Ray?',
        answer: 'Walk-in enquiries are accommodated during operating hours, though pre-booking helps keep waiting times brief.',
      },
      {
        question: 'Will I receive digital images along with the report?',
        answer: 'Yes, you receive the radiologist’s structured report along with printed film or digital image access as requested.',
      },
      {
        question: 'What precautions are taken for pregnant women?',
        answer: 'Always alert our reception and radiographer before entering the X-ray room if you are or may be pregnant so your doctor can evaluate non-ionising alternatives.',
      },
    ],
    editorialTheme: 'xray',
  },
  {
    id: 'ecg',
    slug: 'ecg',
    route: '/services/ecg',
    index: '04',
    name: 'ECG',
    shortTitle: '12-Lead Electrocardiogram',
    tagline: 'Non-invasive cardiac electrical assessment with immediate tracing clarity.',
    summary: 'Resting 12-lead ECG monitoring to evaluate heart rhythm, rate, and baseline cardiac electrical patterns.',
    description:
      'A resting electrocardiogram (ECG) records the electrical signals of your heart through gentle surface electrodes placed on the chest and limbs. Conducted in a calm, private cardiac suite, the procedure takes only a few minutes and requires no recovery downtime.',
    startingTariffInr: 400,
    tariffNote: 'Standard 12-lead resting ECG tariff; physician interpretation available.',
    image: IMAGES.ecgMonitoring,
    imageAlt: 'Indian cardiac technician reviewing a clear 12-lead ECG waveform display next to sterile electrodes',
    secondaryImage: IMAGES.tmtCardiac,
    secondaryImageAlt: 'Cardiology diagnostics room equipped for resting and exercise cardiac monitoring',
    typicalDuration: '10 minutes total visit',
    reportingTime: 'Immediate tracing print; clinical report within 1 hour',
    prescriptionNote: 'Available for routine preventive screening, pre-operative checks, or doctor referrals.',
    preparationSteps: [
      'Avoid applying skin creams, lotions, or oils to your chest, wrists, and ankles on the morning of the test.',
      'Wear a comfortable two-piece outfit that allows easy access to the chest and lower legs.',
      'Rest quietly for 5 minutes upon arriving at the centre before the tracing begins.',
      'Avoid heavy caffeine or smoking for at least 1 hour prior to the ECG if possible.',
    ],
    availableTests: [
      { name: '12-Lead Resting ECG (Digital)', category: 'Baseline Cardiac', tariffInr: 400, preparation: 'Avoid chest lotions', reportingWindow: '30–60 mins' },
      { name: 'Pre-Operative ECG + Review', category: 'Surgical Clearance', tariffInr: 550, preparation: 'Bring surgical advice slip', reportingWindow: '1 hr' },
      { name: 'ECG + Physician Consultation Combo', category: 'Cardiac Review', tariffInr: 950, preparation: 'Prior appointment advised', reportingWindow: 'Same visit' },
    ],
    faqs: [
      {
        question: 'Does an ECG send electricity into my body?',
        answer: 'No. An ECG only records the natural electrical signals already produced by your heart. It is completely non-invasive and painless.',
      },
      {
        question: 'Do I need to fast before an ECG?',
        answer: 'No fasting is required for a resting ECG. Simply avoid applying body lotion to the chest area so electrodes adhere smoothly.',
      },
      {
        question: 'Can a female technician perform my ECG?',
        answer: 'Yes. Female clinical technicians are available to ensure every patient feels completely comfortable and respected during cardiac testing.',
      },
    ],
    editorialTheme: 'ecg',
  },
  {
    id: 'tmt',
    slug: 'tmt',
    route: '/services/tmt',
    index: '05',
    name: 'TMT',
    shortTitle: 'TMT Cardiac Stress Test',
    tagline: 'Supervised treadmill exercise testing to evaluate cardiac response under controlled exertion.',
    summary: 'Monitored multi-stage treadmill testing with continuous ECG and blood pressure observation.',
    description:
      'A Treadmill Test (TMT) observes how your heart responds to structured physical exertion under continuous clinical supervision. Throughout the graded walk, our cardiology team monitors your multi-lead ECG trace, heart rate, blood pressure, and comfort closely.',
    startingTariffInr: 1800,
    tariffNote: 'Includes baseline resting ECG, supervised treadmill protocol, and detailed report.',
    image: IMAGES.tmtCardiac,
    imageAlt: 'Middle-aged Indian patient walking on a medical cardiac stress treadmill while an Indian technician monitors live ECG telemetry',
    secondaryImage: IMAGES.ecgMonitoring,
    secondaryImageAlt: 'Cardiology monitoring equipment ready for baseline cardiac assessment',
    typicalDuration: '35–45 minutes including preparation & cool-down',
    reportingTime: 'Same day structured cardiac stress report',
    prescriptionNote: 'A physician’s referral is strongly advised for TMT. Please inform us of all current cardiac or blood pressure medications.',
    preparationSteps: [
      'Eat only a light meal at least 2–3 hours prior to your scheduled test; avoid heavy meals immediately before walking.',
      'Wear well-fitting walking or running shoes and breathable two-piece athletic clothing.',
      'Consult your prescribing doctor beforehand on whether beta-blockers or specific heart medicines should be continued or paused.',
      'Avoid tea, coffee, energy drinks, and tobacco for at least 3–4 hours before the stress test.',
    ],
    availableTests: [
      { name: 'Treadmill Test (TMT) — Standard Bruce Protocol', category: 'Stress Cardiology', tariffInr: 1800, preparation: 'Light meal 2–3 hrs prior; sports shoes', reportingWindow: 'Same day' },
      { name: 'TMT + Resting ECG + Lipid Profile Bundle', category: 'Preventive Cardiac', tariffInr: 2650, preparation: '10 hrs fasting for blood test first', reportingWindow: 'Same evening' },
    ],
    faqs: [
      {
        question: 'What happens if I feel tired during the treadmill test?',
        answer: 'Your comfort and safety always come first. Our supervising clinician monitors you continuously and will slow or stop the treadmill immediately if you feel dizzy, breathless, uncomfortable, or fatigued.',
      },
      {
        question: 'What footwear should I bring for a TMT?',
        answer: 'Please wear flat, supportive athletic walking or running shoes with good grip. Sandals, heels, or loose slippers are not suitable for treadmill testing.',
      },
      {
        question: 'Should I take my regular blood pressure medicines before TMT?',
        answer: 'Never stop prescribed medication on your own. Always check with your referring doctor before the appointment about whether any specific heart-rate medication needs temporary adjustment.',
      },
    ],
    editorialTheme: 'tmt',
  },
  {
    id: 'health-packages',
    slug: 'health-packages',
    route: '/health-packages',
    index: '06',
    name: 'Health Packages',
    shortTitle: 'Preventive Health Packages',
    tagline: 'Thoughtfully structured preventive health check-ups priced transparently in Indian Rupees.',
    summary: 'Essential, general, comprehensive, senior, and women’s preventive screening panels designed for routine clarity.',
    description:
      'Regular preventive health assessments help you and your physician observe key metabolic, organ, and cardiovascular indicators over time. Our packages combine blood investigations, imaging, and consultation options with clear Rupee tariffs.',
    startingTariffInr: 950,
    tariffNote: 'Transparent package tariffs from ₹950 to ₹4,950 with no hidden surcharges.',
    image: IMAGES.doctorConsultation,
    imageAlt: 'Senior Indian physician explaining preventive health check-up reports to an Indian couple',
    secondaryImage: IMAGES.patientCare,
    secondaryImageAlt: 'Indian care coordinator guiding senior patients with their health check-up folders',
    typicalDuration: '45 minutes to 2.5 hours depending on package',
    reportingTime: 'Same evening for lab panels; imaging & review coordinated together',
    prescriptionNote: 'No prior prescription needed for routine preventive health screening packages.',
    preparationSteps: [
      'Fast for 10–12 hours overnight prior to morning sample collection (water allowed).',
      'Schedule morning slots between 7:00 AM and 10:00 AM for the most comfortable fasting experience.',
      'Bring a list of current daily supplements and medications.',
    ],
    availableTests: [],
    faqs: [],
    editorialTheme: 'packages',
  },
  {
    id: 'departments-consultation',
    slug: 'departments',
    route: '/departments',
    index: '07',
    name: 'Departments & Doctor Consultation',
    shortTitle: 'Departments & Consultations',
    tagline: 'Clear clinical conversations that connect diagnostic findings to practical next steps.',
    summary: 'Dedicated Pathology, Radiology, Non-Invasive Cardiology, and Internal Medicine consultation guidance.',
    description:
      'Diagnostic numbers are most helpful when discussed clearly with a qualified medical professional. Coordinate your diagnostic testing with structured departmental consultations at our Indiranagar centre.',
    startingTariffInr: 600,
    tariffNote: 'In-centre specialist & preventive consultation fees from ₹600.',
    image: IMAGES.patientCare,
    imageAlt: 'Indian clinical coordinator guiding an Indian senior couple along the diagnostic centre corridor',
    secondaryImage: IMAGES.doctorConsultation,
    secondaryImageAlt: 'Senior Indian doctor discussing health screening outcomes with patients',
    typicalDuration: '20–30 minutes consultation',
    reportingTime: 'Written consultation summary provided at visit',
    prescriptionNote: 'Bring your diagnostic reports and ongoing prescriptions for focused clinical guidance.',
    preparationSteps: [
      'Carry recent lab reports, imaging films, and a list of ongoing medications.',
      'Note down any symptoms or specific health questions beforehand.',
    ],
    availableTests: [],
    faqs: [],
    editorialTheme: 'consultation',
  },
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'basic-health-screening',
    name: 'Basic Health Screening',
    category: 'Basic Health Screening',
    tariffInr: 950,
    parameterCount: '38 Parameters',
    fastingRequired: '10 hrs overnight fasting',
    idealFor: 'Annual baseline wellness check for young adults',
    summary: 'A focused, practical starting profile covering complete blood counts, fasting glucose, basic lipid screening, kidney markers, and thyroid screening.',
    includedGroups: [
      { groupName: 'Blood & Metabolic Baseline', items: ['Complete Blood Count (CBC)', 'Fasting Blood Glucose', 'Lipid Profile (Total Cholesterol, HDL, LDL, Triglycerides)'] },
      { groupName: 'Organ & Endocrine Screen', items: ['TSH (Thyroid Stimulating Hormone)', 'Serum Creatinine & Blood Urea', 'Urine Routine Examination'] },
    ],
    preparation: ['10 hours overnight fasting with plain water permitted.', 'Ideal morning visit between 7:00 AM and 10:30 AM.'],
    image: IMAGES.bloodLab,
    imageAlt: 'Clinical pathology testing for Basic Health Screening in India',
  },
  {
    id: 'general-health-checkup',
    name: 'General Health Check-up',
    category: 'General Health Check-up',
    tariffInr: 1650,
    parameterCount: '56 Parameters',
    fastingRequired: '10–12 hrs fasting',
    idealFor: 'Working professionals & routine family check-ups',
    summary: 'Comprehensive blood biochemistry including HbA1c, liver and kidney profiles, complete thyroid panel, and essential vitamin indicators.',
    includedGroups: [
      { groupName: 'Diabetes & Metabolic', items: ['Fasting Blood Glucose', 'HbA1c (3-month average)', 'Complete Lipid Profile'] },
      { groupName: 'Liver, Kidney & Thyroid', items: ['Liver Function Test (LFT)', 'Kidney Function Test (KFT)', 'Thyroid Profile (T3, T4, TSH)'] },
      { groupName: 'Blood & Nutritional', items: ['Complete Blood Count (CBC) & ESR', 'Serum Calcium & Uric Acid', 'Urine Routine Microscopy'] },
    ],
    preparation: ['10–12 hours fasting prior to blood draw.', 'Home sample collection complimentary with this package.'],
    image: IMAGES.centreReception,
    imageAlt: 'Welcoming Indian diagnostic centre lounge for General Health Check-up patients',
  },
  {
    id: 'comprehensive-health-checkup',
    name: 'Comprehensive Health Check-up',
    category: 'Comprehensive Health Check-up',
    tariffInr: 3850,
    parameterCount: '78 Parameters + ECG + X-Ray',
    fastingRequired: '10–12 hrs fasting',
    idealFor: 'Adults 30+ seeking combined blood, imaging & cardiac screening',
    summary: 'Combines complete blood pathology, Vitamin D & B12 levels, iron studies, resting 12-lead ECG, digital Chest X-Ray, and physician report review.',
    includedGroups: [
      { groupName: 'Extensive Blood Pathology', items: ['CBC + ESR', 'FBS, PPBS & HbA1c', 'LFT, KFT & Electrolytes', 'Complete Lipid & Thyroid Profiles'] },
      { groupName: 'Vitamins & Minerals', items: ['Vitamin D (25-OH)', 'Vitamin B12', 'Iron Studies & Ferritin'] },
      { groupName: 'Imaging & Cardiac Review', items: ['12-Lead Resting ECG', 'Digital Chest X-Ray (PA View)', 'Post-Report Doctor Consultation'] },
    ],
    preparation: ['10–12 hours overnight fasting.', 'Allow approximately 90 minutes at the centre for imaging and blood draw.'],
    image: IMAGES.doctorConsultation,
    imageAlt: 'Indian physician reviewing Comprehensive Health Check-up findings with patients',
  },
  {
    id: 'preventive-health-assessment',
    name: 'Preventive Health Assessment',
    category: 'Preventive Health Assessment',
    tariffInr: 4950,
    parameterCount: '84 Parameters + Ultrasound + ECG',
    fastingRequired: '10–12 hrs fasting + full bladder',
    idealFor: 'Thorough annual preventive evaluation for adults & seniors',
    summary: 'Our most complete preventive diagnostic assessment integrating full metabolic, vitamin, and hormonal blood panels with Whole Abdomen Ultrasound, 12-Lead ECG, Digital Chest X-Ray, and an in-person clinical review.',
    includedGroups: [
      { groupName: 'Full Clinical Biochemistry', items: ['CBC + Peripheral Smear', 'Fasting Glucose & HbA1c', 'Complete LFT, KFT & Lipid Profile', 'Thyroid Panel (T3, T4, TSH)'] },
      { groupName: 'Deficiency & Inflammation', items: ['Vitamin D & Vitamin B12', 'High-Sensitivity CRP (hs-CRP)', 'Iron, TIBC & Ferritin'] },
      { groupName: 'Diagnostics & Consultation', items: ['Ultrasound Whole Abdomen & Pelvis', '12-Lead Resting ECG', 'Digital Chest X-Ray', 'Detailed Internal Medicine Consultation'] },
    ],
    preparation: ['10–12 hours overnight fasting (water allowed).', 'Drink water after blood collection for the ultrasound scan.', 'Plan for 2–2.5 hours at our Indiranagar centre.'],
    image: IMAGES.patientCare,
    imageAlt: 'Senior Indian couple escorted during their Preventive Health Assessment at Pranava Diagnostics',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'pathology',
    name: 'Pathology & Clinical Biochemistry',
    shortDesc: 'Automated blood analysis, clinical microscopy, endocrinology, and preventive panels.',
    overview:
      'Handles routine and specialised laboratory testing with barcoded sample tracking, internal quality controls, and timely digital report verification by qualified pathologists.',
    consultationFeeInr: 600,
    timings: 'Mon – Sat: 7:00 AM – 8:00 PM · Sun: 7:30 AM – 2:00 PM',
    facilities: ['Automated Biochemistry & Hematology Analysers', 'Dedicated Phlebotomy Bays', 'Scheduled Home Sample Collection'],
    keyFocusAreas: ['Diabetes & HbA1c Monitoring', 'Thyroid & Metabolic Panels', 'Nutritional & Vitamin Assessments', 'Clinical Urine & Routine Pathology'],
    image: IMAGES.bloodLab,
    imageAlt: 'Indian pathologist and lab technologist managing blood diagnostics',
  },
  {
    id: 'radiology',
    name: 'Radiology & Diagnostic Imaging',
    shortDesc: 'High-resolution ultrasound, colour Doppler studies, and low-dose digital radiography.',
    overview:
      'Provides quiet, patient-centred imaging suites staffed by trained radiographers and reporting radiologists who prioritise comfort, privacy, and clear diagnostic documentation.',
    consultationFeeInr: 700,
    timings: 'Mon – Sat: 8:00 AM – 7:30 PM · Sun: 8:00 AM – 1:30 PM',
    facilities: ['Private Ultrasound & Doppler Suites', 'Ceiling-Mounted Digital X-Ray Unit', 'PACS Digital Image Archiving'],
    keyFocusAreas: ['Abdominal & Pelvic Sonography', 'Obstetric & Maternal Scans', 'Vascular Colour Doppler', 'Thoracic & Orthopaedic Digital X-Ray'],
    image: IMAGES.ultrasoundSuite,
    imageAlt: 'Indian radiologist performing an ultrasound examination',
  },
  {
    id: 'cardiology',
    name: 'Non-Invasive Cardiology Diagnostics',
    shortDesc: 'Resting 12-lead ECG and supervised treadmill cardiac stress testing (TMT).',
    overview:
      'Focused on non-invasive cardiac rhythm and exercise-tolerance assessment in an airy, reassuring clinical environment with attentive cardiac monitoring throughout every session.',
    consultationFeeInr: 800,
    timings: 'Mon – Sat: 8:00 AM – 6:30 PM',
    facilities: ['12-Lead Digital ECG Suite', 'Supervised Treadmill Stress (TMT) Room', 'Dedicated Patient Recovery Seating'],
    keyFocusAreas: ['Baseline Rhythm Evaluation', 'Pre-Operative Cardiac Clearance', 'Exertional Stress Assessment', 'Preventive Heart Risk Screening'],
    image: IMAGES.tmtCardiac,
    imageAlt: 'Supervised treadmill cardiac stress testing in an Indian clinic',
  },
  {
    id: 'preventive-medicine',
    name: 'Preventive & Internal Medicine Consultation',
    shortDesc: 'Structured report reviews, lifestyle discussions, and ongoing preventive health guidance.',
    overview:
      'Connects diagnostic numbers with clear, unhurried clinical conversation. Our consulting physicians help patients understand their blood, imaging, and cardiac reports and plan sensible follow-up steps.',
    consultationFeeInr: 700,
    timings: 'Mon – Sat: 9:30 AM – 1:30 PM & 4:30 PM – 7:30 PM',
    facilities: ['Private Consultation Rooms', 'Digital Report Comparison Desk', 'Preventive Health Package Coordination'],
    keyFocusAreas: ['Post-Package Report Explanation', 'Metabolic & Blood Pressure Follow-Up', 'Senior Citizen Preventive Care', 'Pre-Test Clinical Guidance'],
    image: IMAGES.doctorConsultation,
    imageAlt: 'Senior Indian physician explaining diagnostic reports to patients in a sunlit consultation room',
  },
];

export const PATIENT_JOURNEY = [
  {
    step: '01',
    title: 'Connect With Us',
    summary: 'Explore our diagnostic services, view transparent Rupee tariffs, and submit an appointment enquiry online or by phone.',
    detail: 'Our front-desk coordinators help clarify preparation requirements and confirm suitable time slots.',
    image: IMAGES.centreReception,
    imageAlt: 'Front-desk coordinator welcoming an Indian family at reception',
  },
  {
    step: '02',
    title: 'Schedule Your Visit',
    summary: 'Choose a convenient in-centre appointment slot at Indiranagar or request morning home blood sample collection.',
    detail: 'Receive clear fasting instructions and checklist reminders ahead of your visit.',
    image: IMAGES.patientCare,
    imageAlt: 'Indian care coordinator guiding patients through the diagnostic centre',
  },
  {
    step: '03',
    title: 'Diagnostic Testing',
    summary: 'Qualified technicians and clinicians perform your blood test, scan, or cardiac assessment in calm, clean suites.',
    detail: 'Every stage prioritises privacy, gentle technique, and structured quality procedures.',
    image: IMAGES.bloodLab,
    imageAlt: 'Indian laboratory technologist processing clinical blood samples',
  },
  {
    step: '04',
    title: 'Report & Consultation',
    summary: 'Access verified digital reports through our reporting workflow, with optional in-person physician consultation to discuss findings.',
    detail: 'Printed folders remain available at reception alongside secure digital delivery.',
    image: IMAGES.doctorConsultation,
    imageAlt: 'Indian doctor explaining preventive reports to an Indian couple',
  },
];

export const FACILITY_GALLERY = [
  {
    id: 'reception',
    title: 'Reception & Concierge Desk',
    area: 'Ground Floor · Indiranagar',
    image: IMAGES.centreReception,
    imageAlt: 'Sunlit architectural reception and patient waiting lounge at Pranava Diagnostics',
    spanClass: 'md:col-span-7 md:row-span-2',
    aspectClass: 'aspect-[16/10] md:h-full',
  },
  {
    id: 'pathology-lab',
    title: 'Clinical Pathology Laboratory',
    area: 'Biochemistry & Hematology',
    image: IMAGES.bloodLab,
    imageAlt: 'Automated hematology and biochemistry lab with Indian technologist',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ultrasound-room',
    title: 'Private Ultrasound Suite',
    area: 'Radiology & Sonography',
    image: IMAGES.ultrasoundSuite,
    imageAlt: 'Private sonography imaging room with Indian female radiologist',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'xray-suite',
    title: 'Digital Radiography Suite',
    area: 'Low-Dose Digital X-Ray',
    image: IMAGES.digitalXray,
    imageAlt: 'Ceiling-mounted digital X-ray suite with Indian radiographer',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'ecg-area',
    title: 'Cardiac ECG Bay',
    area: 'Non-Invasive Cardiology',
    image: IMAGES.ecgMonitoring,
    imageAlt: '12-lead ECG monitoring unit in a quiet clinical room',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'tmt-room',
    title: 'Supervised TMT Stress Suite',
    area: 'Cardiac Exercise Testing',
    image: IMAGES.tmtCardiac,
    imageAlt: 'Supervised treadmill stress testing suite with Indian clinician and patient',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'consultation',
    title: 'Physician Consultation Suite',
    area: 'Preventive & Report Review',
    image: IMAGES.doctorConsultation,
    imageAlt: 'Sunlit medical consultation room with Indian doctor and patients',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'corridor',
    title: 'Patient Care Corridor & Lounge',
    area: 'Senior-Friendly Accessibility',
    image: IMAGES.patientCare,
    imageAlt: 'Bright barrier-free diagnostic corridor with Indian care coordinator assisting senior couple',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Comprehensive Diagnostics Under One Roof',
    description: 'Blood labs, ultrasound, digital X-ray, ECG, TMT, and physician consultations coordinated seamlessly in one calm Indiranagar facility.',
  },
  {
    index: '02',
    title: 'Transparent Tariffs in Indian Rupees',
    description: 'Clear upfront pricing in ₹ for individual tests, preventive packages, and consultations—accepting UPI, cards, and cash.',
  },
  {
    index: '03',
    title: 'Patient-Centred Comfort & Privacy',
    description: 'Thoughtful waiting lounges, senior-friendly corridors, private imaging suites, and attentive clinical coordinators.',
  },
  {
    index: '04',
    title: 'Structured Reporting & Clinical Continuity',
    description: 'Organised digital report delivery and optional doctor consultations so test results lead to informed health conversations.',
  },
  {
    index: '05',
    title: 'Convenient Appointment & Home Collection Access',
    description: 'Simple online or phone enquiries with early-morning slots starting at 7:00 AM and home blood collection across Bengaluru.',
  },
];

export const VISIT_GUIDE_ITEMS = [
  {
    label: 'Before You Arrive',
    title: 'Fasting & Preparation Clarity',
    description: 'Check whether your blood panel or abdominal ultrasound requires 8–12 hours of fasting or a full bladder. Plain drinking water is always encouraged.',
  },
  {
    label: 'At Reception',
    title: 'Documents & Transparent Billing',
    description: 'Carry your doctor’s prescription (mandatory for obstetric scans), prior reports if available, and a photo ID. Tariffs are shared clearly in ₹ before testing.',
  },
  {
    label: 'Home Phlebotomy',
    title: 'Morning Home Sample Collection',
    description: 'Available across Bengaluru from 6:30 AM to 11:30 AM for blood labs and preventive blood packages. ₹150 collection fee, waived on orders above ₹1,500.',
  },
  {
    label: 'After Your Test',
    title: 'Digital Reports & Review',
    description: 'Routine blood and imaging reports are delivered digitally once verified, with printed report folders and follow-up physician slots available at the centre.',
  },
];

export const HEALTH_INSIGHTS: ArticleItem[] = [
  {
    slug: 'understanding-routine-blood-panels-india',
    category: 'Understanding Common Diagnostic Tests',
    title: 'Reading Your Routine Blood Panel: What CBC, HbA1c, and Lipid Markers Tell Your Doctor',
    excerpt: 'A plain-language guide to the three most commonly requested Indian preventive blood tests and why clinicians interpret them together rather than in isolation.',
    readTime: '5 min read',
    publishedDate: '12 November 2026',
    image: IMAGES.bloodLab,
    imageAlt: 'Indian laboratory technologist preparing clinical blood panels',
    reviewedNote: 'Educational patient information reviewed for responsible clinical clarity. Always discuss personal values with your doctor.',
    sections: [
      {
        heading: 'Why Doctors Look at Patterns Rather Than Single Numbers',
        paragraphs: [
          'When you open a laboratory report, seeing dozens of rows and reference ranges can feel overwhelming. Clinicians rarely rely on a single isolated reading—instead, they evaluate trends alongside your age, symptoms, diet, family history, and current medications.',
          'Routine tests such as Complete Blood Count (CBC), HbA1c, and Lipid Profile provide a structured snapshot of red and white blood cells, average three-month blood glucose control, and circulating cholesterol fractions.',
        ],
      },
      {
        heading: 'Key Panels Explained Simply',
        paragraphs: [
          'Complete Blood Count (CBC) measures haemoglobin, red blood cells, white blood cells, and platelets. In India, where nutritional iron or B12 insufficiency is common, haemoglobin and mean corpuscular volume (MCV) offer helpful early clues.',
          'HbA1c reflects your average blood sugar levels over roughly the past 8–12 weeks and does not require fasting. Pairing it with a Fasting Blood Sugar (FBS) helps your physician understand both day-to-day and longer-term glucose balance.',
          'A Complete Lipid Profile examines Total Cholesterol, LDL, HDL, and Triglycerides. An overnight 10–12 hour fast ensures triglycerides reflect your true baseline rather than a recent meal.',
        ],
      },
      {
        heading: 'Making Your Next Consultation Productive',
        paragraphs: [
          'Keep your past annual reports in one folder or digital archive. Comparing this year’s values with previous years often provides far more useful context than a single standalone printout.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-for-fasting-tests-and-ultrasound',
    category: 'Preparing for a Diagnostic Appointment',
    title: 'How to Prepare Smoothly for a Morning Blood Test, Abdominal Ultrasound, or TMT',
    excerpt: 'Practical Indian household checklist covering tea/coffee fasting rules, drinking water, daily blood-pressure medicines, and footwear for cardiac testing.',
    readTime: '4 min read',
    publishedDate: '04 November 2026',
    image: IMAGES.ultrasoundSuite,
    imageAlt: 'Indian female radiologist preparing a calm ultrasound suite',
    reviewedNote: 'General preparation guidance; always follow specific instructions given by your referring physician.',
    sections: [
      {
        heading: 'Fasting Rules Without the Confusion',
        paragraphs: [
          'Fasting for a diagnostic test means avoiding food, milk, filter coffee, tea, juice, and snacks for 10–12 hours beforehand. Plain water is completely fine—in fact, sipping water keeps your veins well-hydrated for an easier blood draw.',
          'If you have diabetes or take insulin, ask your clinician before fasting so your blood sugar does not dip excessively while waiting for an early-morning slot.',
        ],
      },
      {
        heading: 'Coordinating Blood Tests With Abdominal Ultrasound',
        paragraphs: [
          'When a health package includes both fasting blood tests and a Whole Abdomen Ultrasound, our team collects your fasting blood sample first. Afterward, you may drink water so your bladder fills comfortably for pelvic and KUB sonography, and enjoy breakfast right after the scan.',
        ],
      },
      {
        heading: 'Getting Ready for ECG or Treadmill Testing (TMT)',
        paragraphs: [
          'Avoid body oils or chest lotions on the morning of cardiac testing so electrodes maintain clean skin contact. For TMT, bring comfortable athletic shoes and breathable two-piece clothing, and have a light meal 2–3 hours prior.',
        ],
      },
    ],
  },
  {
    slug: 'building-an-annual-preventive-health-routine',
    category: 'Preventive Health Check-ups',
    title: 'Building a Calm, Practical Annual Preventive Health Routine for Indian Families',
    excerpt: 'How to choose between basic screening and comprehensive preventive panels across different life stages without over-testing.',
    readTime: '4 min read',
    publishedDate: '24 October 2026',
    image: IMAGES.doctorConsultation,
    imageAlt: 'Senior Indian physician reviewing preventive health options with a family',
    reviewedNote: 'Intended for general preventive health awareness; individual screening schedules should be tailored by a licensed physician.',
    sections: [
      {
        heading: 'Matching Screening to Your Life Stage',
        paragraphs: [
          'Preventive healthcare works best when it is consistent and proportionate. Young adults in their twenties and early thirties often benefit from a focused Basic Health Screening covering blood counts, sugar, lipids, and thyroid markers.',
          'From the late thirties onwards—or earlier when family history of diabetes, hypertension, or thyroid conditions is present—combining blood panels with resting ECG, vitamin profiles, and periodic ultrasound offers broader perspective.',
        ],
      },
      {
        heading: 'The Value of Post-Report Conversation',
        paragraphs: [
          'A preventive package is only the first half of the journey. Setting aside twenty minutes with an internal medicine physician to review your results helps translate numbers into realistic nutrition, sleep, exercise, or medical follow-up habits.',
        ],
      },
    ],
  },
];

export const HOME_FAQS: ServiceFaq[] = [
  {
    question: 'What diagnostic services are available at Pranava Diagnostics?',
    answer: 'We offer Clinical Blood Labs & Pathology, Ultrasound & Colour Doppler, Digital X-Ray, 12-Lead ECG, Supervised Treadmill Stress Testing (TMT), Preventive Health Packages, and Departmental Doctor Consultations at our Indiranagar, Bengaluru centre.',
  },
  {
    question: 'How can I book an appointment?',
    answer: 'You can submit an enquiry directly through our online appointment form on this website or call our reception desk at +91 80 4128 7400 during operating hours. Our team confirms your slot and shares preparation details promptly.',
  },
  {
    question: 'Do I need a doctor’s prescription for diagnostic tests?',
    answer: 'Routine preventive health packages and standard wellness blood panels can be enquired directly. However, a valid doctor’s prescription is required for obstetric ultrasound scans (along with government photo ID per PCPNDT guidelines) and strongly advised for X-Ray and TMT stress tests.',
  },
  {
    question: 'How should I prepare for a blood test?',
    answer: 'For fasting blood sugar, lipid profiles, or comprehensive health packages, fast for 10–12 hours overnight. Drinking plain water is allowed and encouraged, while tea, coffee, milk, and food should be avoided until after sample collection.',
  },
  {
    question: 'How are test tariffs structured and what payment methods are accepted?',
    answer: 'All individual test tariffs and health packages are transparently listed in Indian Rupees (₹), starting from ₹300 for routine blood tests and ₹950 for preventive packages. We accept UPI, RuPay, Credit/Debit Cards, and Cash at the centre.',
  },
  {
    question: 'How can I enquire about ultrasound services?',
    answer: 'Select Ultrasound from our Diagnostic Services page or call +91 80 4128 7400. Mention the scan written on your prescription so our team can confirm the exact ₹ tariff and fasting or bladder-filling instructions.',
  },
  {
    question: 'How can I obtain my diagnostic reports?',
    answer: 'Once clinically verified, digital PDF reports are sent to your registered email and phone notification channel. Printed report folders and imaging films can also be collected directly at our Indiranagar reception desk.',
  },
  {
    question: 'Are preventive health packages available for families and senior citizens?',
    answer: 'Yes. We offer Basic Health Screening (₹950), General Health Check-up (₹1,650), Comprehensive Health Check-up (₹3,850), and Preventive Health Assessment (₹4,950). Morning home sample collection is complimentary for blood bookings above ₹1,500.',
  },
  {
    question: 'How can I consult a doctor after receiving my reports?',
    answer: 'You may schedule an in-centre consultation in Internal Medicine, Radiology review, or Cardiology guidance (consultation tariffs from ₹600–₹800). Comprehensive and Preventive packages include a report review consultation.',
  },
  {
    question: 'What are the centre’s operating hours and location?',
    answer: 'We are open Monday to Saturday from 7:00 AM to 8:00 PM, and Sundays from 7:30 AM to 2:00 PM, located at No. 428, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038 (400 metres from Indiranagar Metro Station).',
  },
];
