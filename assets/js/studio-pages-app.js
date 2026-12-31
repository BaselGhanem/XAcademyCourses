import { renderExcelOutcomes, renderExcelCurriculum, bindExcelLearning } from "./excel-learning.js?v=1";
import { excelSalesOverview, excelSalesPreview, excelSalesProject, bindExcelSales } from "./excel-sales.js?v=3";
import { studioOverview, studioReport, studioProject, studioTrainer, bindStudio } from "./studio-pages.js?v=8";
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import { getFirestore, collection, getDocs, getDoc, doc, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import { firebaseConfig, brand } from './firebase-config.js';
import { DEFAULT_COURSES, DEFAULT_COHORTS, ARAB_COUNTRIES } from './default-data.js';

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const app = document.getElementById('app');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let compactLayout = matchMedia(`(max-width: 800px), (max-height: 720px)`).matches;
let excelHandheld = matchMedia(`(max-width: 800px)`).matches;

const T = {
  ar: {
    start: 'استكشف الدورات',
    choose: 'اختر دورتك',
    chooseSub: 'اختر المسار الأقرب لشغلك. الفرق بسيط: Excel للعمل اليومي والتحليل السريع، وPower BI لربط البيانات وبناء تقارير تفاعلية.',
    open: 'التسجيل مفتوح',
    info: 'قريبًا',
    full: 'المقاعد مكتملة',
    closed: 'التسجيل مغلق',
    upcoming: 'قريبًا',
    next: 'التالي',
    back: 'السابق',
    restart: 'ابدأ الرحلة من جديد',
    heroTitle: 'استثمر في مهارة تفتح لك فرص أكبر.',
    heroText: 'تجربة تدريب عملية ومباشرة تساعدك تتعلم بوضوح، تطبق بنفسك، وتطلع بمهارة تستخدمها فعليًا.',
    heroMicro1: 'تطبيق عملي',
    heroMicro2: 'شرح مباشر',
    heroMicro3: 'مهارات قابلة للاستخدام',
    heroImageAlt: 'مساحة تعلم عملية تشجع على التطور المهني',
    heroImageNote: 'تعلّم. طبّق. استخدمها فعليًا.',
    overview: 'عن الدورة',
    outcomes: 'ماذا ستتمكن من فعله؟',
    curriculum: 'المنهاج',
    schedule: 'المواعيد',
    certificate: 'الشهادة',
    certificateSub: 'شهادة حضور دولية تعكس المشاركة وإتمام البرنامج التدريبي.',
    outcomesSub: 'هذه هي القيمة العملية التي ستخرج بها بعد التطبيق داخل الدورة.',
    curriculumStage: 'كيف تسير الدورة؟',
    curriculumStageSub: 'محاور واضحة ومباشرة، مرتبة من الأساس إلى التطبيق العملي.',
    certificateIssuer: 'تصدر الشهادة من',
    certificateRecognitions: 'أبرز الأختام والاعتمادات الظاهرة على الشهادة',
    certificateBenefit: 'قيمة الشهادة',
    certificateBenefitText: 'إضافة قوية لملفك المهني، وتوثيق أن التدريب تم ضمن إطار دولي موضح على الشهادة نفسها.',
    trainingStyleTitle: 'أسلوب التدريب',
    trainingStyleText: 'شرح واضح، تطبيق مباشر، وربط دائم بين المهارة وبين استخدامها الحقيقي في العمل.',
    name: 'شو اسمك؟',
    mobile: 'رقم الموبايل',
    title: 'ما هو مسماك الوظيفي؟',
    email: 'بريدك الإلكتروني',
    review: 'راجع تسجيلك',
    price: 'رسوم الدورة',
    payment: 'الدفع',
    namePh: 'اكتب الاسم',
    titlePh: 'اكتب المسمى الوظيفي',
    emailPh: 'name@example.com',
    phonePh: 'اكتب رقم الموبايل',
    submit: 'إرسال طلب التسجيل',
    paymentStatus: 'بانتظار التأكيد',
    success: 'تم استلام تسجيلك',
    successText: 'رح يتواصل معك مسؤول التسجيل في X Academy لمتابعة تسجيلك.',
    whatsapp: 'تواصل معنا على WhatsApp',
    registerClosed: 'التسجيل غير متاح حاليًا',
    registerClosedText: 'يمكنك التعرّف على الدورة الآن، وعند فتح التسجيل ستظهر لك الخطوة التالية مباشرة.',
    certMissing: 'شهادة إتمام من X Academy بعد إتمام متطلبات الدورة.',
    awarded: 'تُمنح بعد إتمام متطلبات الدورة.',
    sessions: 'جلسات',
    hours: 'ساعة تدريب',
    fee: 'رسوم البرنامج',
    offer: 'عرض خاص',
    until: 'حتى',
    paymentText: 'بعد إرسال طلب التسجيل، رح يتواصل معك مسؤول التسجيل في X Academy لمتابعة تسجيلك.',
    paymentBoxTitle: 'الخطوة التالية',
    paymentBoxText: 'رح يتواصل معك مسؤول التسجيل في X Academy لمتابعة تسجيلك.',
    countrySearch: 'ابحث عن الدولة',
    required: 'هذا الحقل مطلوب.',
    invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    invalidPhone: 'يرجى إدخال رقم صحيح.',
    waitingList: 'قائمة الانتظار',
    waitingText: 'المقاعد الحالية مكتملة. اترك بياناتك وسنتواصل معك عند توفر مقعد.',
    waitingSuccess: 'تمت إضافتك إلى قائمة الانتظار.',
    course: 'الدورة',
    cohort: 'موعد الدورة',
    status: 'الحالة',
    phone: 'الموبايل',
    jobTitle: 'المسمى الوظيفي',
    loading: 'جاري التحضير',
    bestFor: 'مناسبة لك إذا',
    level: 'المستوى',
    curriculumSub: 'محاور واضحة ومباشرة تقودك من الأساس إلى التطبيق.',
    program: 'ماذا ستتعلم وتطبق؟',
    scheduleInvestment: 'المواعيد والرسوم',
    registerDetails: 'بيانات التسجيل',
    registerSub: 'كل المعلومات أمامك الآن. اترك بياناتك لتأكيد طلب التسجيل.',
    trainerLabel: 'المدرب',
    trainerName: 'Basel Ghanem',
    trainerRole: 'Senior Sales Analyst • Excel • Power BI • Data Analytics',
    learningStyle: 'تطبيق عملي على سيناريوهات عمل حقيقية',
    certificateSimple: 'شهادة حضور دولية من LPCIS باعتمادات متعددة',
    privacy: 'تُستخدم بياناتك فقط للتواصل بخصوص التسجيل وتأكيد المقعد.',
    scheduleSub: 'مواعيد الجلسات القادمة',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    trainingDays: 'أيام التدريب',
    heroStat1Value: '4000+',
    heroStat1Label: 'متدرب دربهم Basel',
    heroStat2Value: 'Excel & Power BI',
    heroStat2Label: 'مسارات عملية مرتبطة بالعمل',
    heroStat3Value: 'Dar Al-Dawaa',
    heroStat3Label: 'خبرة عملية في التحليل واتخاذ القرار',
    trainerHeadline: 'Basel Ghanem',
    trainerMicroBio: 'Senior Sales Analyst في Dar Al-Dawaa، ومدرب ومستشار في X Academy بخبرة عملية في Excel وPower BI وتحليل البيانات.',
    cardHint: 'اعرف إن كانت الدورة مناسبة لك',
    courseStatePrefix: ''
  },
  en: {
    start: 'Explore courses',
    choose: 'Choose your course',
    chooseSub: 'Choose the path closest to your work: Excel for day-to-day analysis and workflow, or Power BI for connected data and interactive reporting.',
    open: 'Registration open',
    info: 'Coming soon',
    full: 'Full',
    closed: 'Registration closed',
    upcoming: 'Coming soon',
    next: 'Next',
    back: 'Back',
    restart: 'Start over',
    heroTitle: 'Invest in a skill that opens bigger opportunities.',
    heroText: 'A practical, direct learning experience designed to help you understand clearly, practice hands-on, and leave with a skill you can actually use.',
    heroMicro1: 'Hands-on practice',
    heroMicro2: 'Clear instruction',
    heroMicro3: 'Skills you can use',
    heroImageAlt: 'A practical learning workspace that encourages professional growth',
    heroImageNote: 'Learn it. Apply it. Use it.',
    overview: 'Course overview',
    outcomes: 'What will you be able to do?',
    curriculum: 'Curriculum',
    schedule: 'Schedule',
    certificate: 'Certificate',
    certificateSub: 'An international attendance certificate that reflects participation and program completion.',
    outcomesSub: 'These are the practical gains you should expect after applying the course content.',
    curriculumStage: 'How does the course flow?',
    curriculumStageSub: 'Clear learning blocks arranged from foundation to practical application.',
    certificateIssuer: 'Issued by',
    certificateRecognitions: 'Key seals and recognitions shown on the certificate',
    certificateBenefit: 'Certificate value',
    certificateBenefitText: 'A strong addition to your professional profile, documenting that the training was delivered within an international framework shown on the certificate itself.',
    trainingStyleTitle: 'Training style',
    trainingStyleText: 'Clear explanation, direct hands-on practice, and a constant link between the skill and its real use at work.',
    name: 'What’s your name?',
    mobile: 'Your mobile number',
    title: 'What’s your job title?',
    email: 'Your email',
    review: 'Review your registration',
    price: 'Course fee',
    payment: 'Payment',
    namePh: 'Enter your name',
    titlePh: 'Enter your job title',
    emailPh: 'name@example.com',
    phonePh: 'Enter your mobile number',
    submit: 'Submit registration',
    paymentStatus: 'Pending confirmation',
    success: 'Registration received',
    successText: 'An X Academy registration officer will contact you to continue your registration.',
    whatsapp: 'Contact us on WhatsApp',
    registerClosed: 'Registration is not open right now',
    registerClosedText: 'You can explore the course now. Registration will appear here when a new schedule opens.',
    certMissing: 'A completion certificate from X Academy is issued after meeting the course requirements.',
    awarded: 'Awarded after meeting the course requirements.',
    sessions: 'sessions',
    hours: 'training hours',
    fee: 'Program fee',
    offer: 'Special offer',
    until: 'until',
    paymentText: 'After you submit your request, an X Academy registration officer will contact you to continue your registration.',
    paymentBoxTitle: 'What happens next',
    paymentBoxText: 'An X Academy registration officer will contact you to continue your registration.',
    countrySearch: 'Search country',
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    invalidPhone: 'Please enter a valid number.',
    waitingList: 'Waiting list',
    waitingText: 'This schedule is currently full. Leave your details and we’ll contact you when a seat becomes available.',
    waitingSuccess: 'You’re on the waiting list.',
    course: 'Course',
    cohort: 'Schedule',
    status: 'Status',
    phone: 'Mobile',
    jobTitle: 'Job title',
    loading: 'Preparing',
    bestFor: 'Best for you if',
    level: 'Level',
    curriculumSub: 'A clear structure that takes you from the foundation to applied use.',
    program: 'What will you learn and apply?',
    scheduleInvestment: 'Schedule & fee',
    registerDetails: 'Registration details',
    registerSub: 'You have the key information now. Leave your details to request your seat.',
    trainerLabel: 'Trainer',
    trainerName: 'Basel Ghanem',
    trainerRole: 'Senior Sales Analyst • Excel • Power BI • Data Analytics',
    learningStyle: 'Hands-on learning with real work scenarios',
    certificateSimple: 'International LPCIS certificate with multiple recognitions',
    privacy: 'Your details are used only to contact you about registration and seat confirmation.',
    scheduleSub: 'Upcoming session dates',
    startDate: 'Start date',
    endDate: 'End date',
    trainingDays: 'Training days',
    heroStat1Value: '4000+',
    heroStat1Label: 'professionals trained by Basel',
    heroStat2Value: 'Excel & Power BI',
    heroStat2Label: 'practical tracks built around work',
    heroStat3Value: 'Dar Al-Dawaa',
    heroStat3Label: 'hands-on analytical experience',
    trainerHeadline: 'Basel Ghanem',
    trainerMicroBio: 'Senior Sales Analyst at Dar Al-Dawaa and a trainer/consultant at X Academy with practical experience in Excel, Power BI, and data analytics.',
    cardHint: 'See if this course fits your work',
    courseStatePrefix: ''
  }
};

const state = {
  lang: localStorage.getItem('xa_lang') || 'ar',
  view: 'home',
  course: null,
  cohort: null,
  step: 0,
  courses: DEFAULT_COURSES,
  cohorts: DEFAULT_COHORTS,
  submitting: false,
  error: '',
  countryOpen: false,
  form: JSON.parse(localStorage.getItem('xa_registration_draft') || '{}'),
  country: ARAB_COUNTRIES.find((c) => c.code === (localStorage.getItem('xa_country_code') || '+962')) || ARAB_COUNTRIES[6],
  visitorId: getOrCreateId('xa_visitor_id', 'local'),
  sessionId: getOrCreateId('xa_session_id', 'session'),
  returning: Boolean(localStorage.getItem('xa_seen_before')),
  submittedStatus: ''
};
localStorage.setItem('xa_seen_before', '1');

function getOrCreateId(key, scope) {
  const store = scope === 'session' ? sessionStorage : localStorage;
  let value = store.getItem(key);
  if (!value) {
    value = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    store.setItem(key, value);
  }
  return value;
}

function txt(key) {
  return T[state.lang][key] || key;
}

function localized(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[state.lang] || value.ar || value.en || '';
}


function copy(ar, en) {
  return state.lang === `ar` ? ar : en;
}

function experienceFor(course = {}) {
  if (course.id === `excel`) {
    return {
      decision: localized(course.fit),
      signal: copy(`من الزيارة للقرار`, `FROM SALES CALL TO DECISION`),
      scenarios: [
        copy(`بتزور عملاءك بس التارجت بعده بعيد`, `You visit customers but are still behind target`),
        copy(`بدك تعرف وين في فرصة نمو`, `You want to know where to grow`),
        copy(`بدك تتوقع النتيجة قبل نهاية الشهر`, `You want to forecast attainment before month-end`)
      ],
      pipeline: [
        {label:copy(`العملاء`,`Accounts`),code:`01`},
        {label:copy(`الاصناف`,`Products`),code:`02`},
        {label:copy(`التارجت`,`Targets`),code:`03`},
        {label:`Forecast`,code:`04`}
      ],
      before: [
        copy(`وين خسرت مبيعات؟`,`Where did I lose sales?`),
        copy(`اي صنف عنده فرصة؟`,`Which product can grow?`),
        copy(`كيف اوزع التارجت؟`,`How should I allocate targets?`),
        copy(`وين رح اخلص الشهر؟`,`Where will I finish the month?`),
        copy(`قديش لازم ابيع اليوم؟`,`How much do I need to sell today?`)
      ],
      after: [],
      outcomeTag: copy(`من التقرير للقرار`, `FROM REPORT TO DECISION`),
      accent: `excel`
    };
  }

  if (course.id === `powerbi`) {
    return {
      decision: copy(`إذا كانت بياناتك موزعة على أكثر من مصدر وتريد Model واحد وتقارير تتفاعل مع السؤال — فهذا هو المسار.`, `If your data lives across multiple sources and you want one model with reports that respond to the question, this is the path.`),
      signal: copy(`من بيانات متفرقة إلى قصة واحدة`, `From scattered data to one story`),
      scenarios: [
        copy(`تجمع تقارير من أكثر من ملف أو نظام`, `You consolidate reporting from multiple files or systems`),
        copy(`تريد Metrics موحدة بدل اختلاف الأرقام بين التقارير`, `You want consistent metrics instead of conflicting numbers`),
        copy(`تريد Report تفاعلي بدل إرسال نسخة جديدة كل مرة`, `You want an interactive report instead of sending a new copy every time`)
      ],
      pipeline: [
        { label: copy(`مصادر`, `Sources`), code: `01` },
        { label: copy(`Model`, `Model`), code: `02` },
        { label: `DAX`, code: `03` },
        { label: copy(`Story`, `Story`), code: `04` }
      ],
      before: [copy(`ملفات منفصلة`, `Separate files`), copy(`حسابات مشتتة`, `Scattered calculations`), copy(`تقارير ثابتة`, `Static reports`)],
      after: [copy(`نموذج بيانات مترابط`, `A connected data model`), copy(`Measures موحدة بـ DAX`, `Consistent DAX measures`), copy(`Report تفاعلي قابل للمشاركة`, `An interactive, shareable report`)],
      outcomeTag: copy(`التحول`, `THE SHIFT`),
      accent: `powerbi`
    };
  }

  return {
    decision: localized(course.fit) || localized(course.intro),
    signal: localized(course.promise),
    scenarios: [localized(course.fit), localized(course.level)].filter(Boolean),
    pipeline: (course.modules?.[state.lang] || course.modules?.ar || []).slice(0, 4).map((item, index) => ({ label: item.title, code: String(index + 1).padStart(2, `0`) })),
    before: [],
    after: course.outcomes?.[state.lang] || course.outcomes?.ar || [],
    outcomeTag: copy(`النتيجة`, `OUTCOME`),
    accent: `generic`
  };
}

function courseQuestion(course) {
  if (course?.id === `excel`) return copy(`هل Advanced Excel مناسب لك؟`, `Is Advanced Excel right for you?`);
  if (course?.id === `powerbi`) return copy(`هل Power BI مناسب لك؟`, `Is Power BI right for you?`);
  return copy(`هل هذه الدورة مناسبة لك؟`, `Is this course right for you?`);
}

function studioStepName(key) {
  const names = {
    overview: txt(`overview`), demo: copy(`التقرير التفاعلي`,`Interactive report`),
    project: copy(`المشروع التطبيقي`,`Practical project`), trainer: copy(`المدرب`,`Your trainer`),
    outcomes: copy(`النتائج`,`Outcomes`), curriculum: txt(`curriculum`),
    schedule: txt(`scheduleInvestment`), certificate: txt(`certificate`),
    [`certificate-details`]: copy(`تفاصيل الشهادة`,`Certificate details`),
    register: txt(`registerDetails`), review: txt(`review`),
    confirmation: copy(`تاكيد الطلب`,`Request received`),availability:txt(`status`),waiting:txt(`waitingList`)
  };
  if(key?.startsWith(`outcomes-`)) return `${copy(`النتيجة`,`Outcome`)} ${Number(key.split(`-`)[1])+1}`;
  if(key?.startsWith(`sessions-`)) return copy(`مواعيد الجلسات`,`Session dates`);
  return names[key] || txt(`next`);
}
function nextStepLabel(key) {
  if(key === `overview` && state.course?.id === `excel` && excelHandheld) return copy(`جرب تقرير المبيعات`,`Try the sales report`);
  if(key === `register`) return copy(`راجع طلبك`,`Review request`);
  const steps=buildSteps();
  const next=steps[steps.indexOf(key)+1];
  return `${copy(`التالي`,`Next`)} - ${studioStepName(next)}`;
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('xa_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-en', lang === 'en');
  render();
}

function statusLabel(status) {
  if (status === 'open') return txt('open');
  if (status === 'information') return txt('info');
  if (status === 'full') return txt('full');
  if (status === 'closed') return txt('closed');
  return txt('upcoming');
}

function parseSessionDate(value) {
  const text = String(value || '').trim();
  let day, month, year;
  let match = text.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (match) { day = Number(match[1]); month = Number(match[2]); year = Number(match[3]); }
  else {
    match = text.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    year = Number(match[1]); month = Number(match[2]); day = Number(match[3]);
  }
  const date = new Date(year, month - 1, day, 23, 59, 59, 999);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

function todayStart() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function datedSessions(run) {
  return (run?.sessions || [])
    .map((session) => ({ ...session, parsedDate: parseSessionDate(session.date) }))
    .filter((session) => session.parsedDate)
    .sort((a, b) => a.parsedDate - b.parsedDate);
}

function effectiveRunStatus(run) {
  if (!run || !['open', 'full'].includes(run.status)) return run?.status || 'closed';
  if (Number(run.seatsRemaining) === 0 && run.seatsRemaining !== null && run.seatsRemaining !== '') return 'full';
  return run.status;
}

function isPublicRun(run) {
  const sessions = datedSessions(run);
  return Boolean(
    run &&
    ['open', 'full'].includes(effectiveRunStatus(run)) &&
    sessions.length &&
    sessions[0].parsedDate >= todayStart()
  );
}

function activeCohort(courseId) {
  const candidates = state.cohorts
    .filter((run) => run.courseId === courseId && isPublicRun(run))
    .sort((a, b) => datedSessions(a)[0].parsedDate - datedSessions(b)[0].parsedDate);
  return candidates[0] || null;
}

function visibleCourses() {
  return state.courses
    .filter((c) => c.visibility !== 'hidden')
    .sort((a, b) => (a.order || 99) - (b.order || 99));
}

function courseDisplayStatus(course) {
  if (course.visibility === 'information') return 'information';
  if (course.visibility === 'closed') return 'closed';
  if (course.visibility !== 'open') return course.visibility;
  const cohort = activeCohort(course.id);
  return cohort ? effectiveRunStatus(cohort) : 'upcoming';
}

function isOpen() {
  return state.course?.visibility === 'open' && effectiveRunStatus(state.cohort) === 'open' && isPublicRun(state.cohort);
}

function isFull() {
  return state.course?.visibility === 'open' && effectiveRunStatus(state.cohort) === 'full' && isPublicRun(state.cohort);
}

function sessionHours(session) {
  const raw = String(session?.time || '');
  const parts = raw.split(/\s+-\s+/);
  if (parts.length !== 2) return null;
  const endHasPm = /مساء|pm/i.test(parts[1]);
  const endHasAm = /صباح|am/i.test(parts[1]);
  const toMinutes = (part, inferPm = false, inferAm = false) => {
    const match = part.match(/(\d{1,2}):(\d{2})/);
    if (!match) return null;
    let hour = Number(match[1]);
    const minute = Number(match[2]);
    const pm = /مساء|pm/i.test(part) || (!/صباح|am/i.test(part) && inferPm);
    const am = /صباح|am/i.test(part) || (!/مساء|pm/i.test(part) && inferAm);
    if (pm && hour < 12) hour += 12;
    if (am && hour === 12) hour = 0;
    return hour * 60 + minute;
  };
  const start = toMinutes(parts[0], endHasPm, endHasAm);
  const end = toMinutes(parts[1]);
  if (start == null || end == null || end <= start) return null;
  return (end - start) / 60;
}

function durationHours() {
  const values = (state.cohort?.sessions || []).map(sessionHours);
  if (!values.length || values.some((value) => value == null)) return null;
  return values.reduce((sum, value) => sum + value, 0);
}


function formatScheduleDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(state.lang === `ar` ? `ar-JO-u-nu-latn` : `en-GB`, {
    day: `2-digit`, month: `2-digit`, year: `numeric`
  }).format(date).replace(/[\u200e\u200f\u061c]/g, ``);
}

function scheduleDayName(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'long' }).format(date);
}

function scheduleTimeSummary(sessions) {
  const times = [...new Set((sessions || []).map((session) => String(session.time || '').trim()).filter(Boolean))];
  if (times.length !== 1) return '';
  const raw = times[0];
  const parts = raw.split(/\s+-\s+/);
  if (parts.length !== 2) return state.lang === 'ar' ? `من الساعة ${raw}` : `at ${raw}`;
  const start = parts[0].trim();
  const end = parts[1].trim();
  return state.lang === 'ar' ? `من الساعة ${start} إلى ${end}` : `from ${start} to ${end}`;
}

function scheduleNarrative(run) {
  const sessions = datedSessions(run);
  if (!sessions.length) return '';
  const first = sessions[0];
  const last = sessions[sessions.length - 1];
  const uniqueDays = [];
  sessions.forEach((session) => {
    const day = scheduleDayName(session.parsedDate);
    if (day && !uniqueDays.includes(day)) uniqueDays.push(day);
  });
  const joinDays = (days) => {
    if (days.length <= 1) return days[0] || '';
    if (state.lang === 'ar') return days.length === 2 ? `${days[0]} و${days[1]}` : `${days.slice(0, -1).join('، ')} و${days.at(-1)}`;
    return days.length === 2 ? `${days[0]} and ${days[1]}` : `${days.slice(0, -1).join(', ')}, and ${days.at(-1)}`;
  };
  const time = scheduleTimeSummary(sessions);
  if (state.lang === 'ar') {
    return `تبدأ يوم ${scheduleDayName(first.parsedDate)} ${formatScheduleDate(first.parsedDate)} وتنتهي يوم ${scheduleDayName(last.parsedDate)} ${formatScheduleDate(last.parsedDate)}، أيام ${joinDays(uniqueDays)}${time ? `، ${time}` : ''}.`;
  }
  return `Starts ${scheduleDayName(first.parsedDate)}, ${formatScheduleDate(first.parsedDate)} and ends ${scheduleDayName(last.parsedDate)}, ${formatScheduleDate(last.parsedDate)}. Sessions are on ${joinDays(uniqueDays)}${time ? `, ${time}` : ''}.`;
}

function scheduleMeta(run) {
  const sessions = datedSessions(run);
  if (!sessions.length) return { start: '', end: '', days: '', time: '' };
  const first = sessions[0];
  const last = sessions[sessions.length - 1];
  const uniqueDays = [];
  sessions.forEach((session) => {
    const day = scheduleDayName(session.parsedDate);
    if (day && !uniqueDays.includes(day)) uniqueDays.push(day);
  });
  const joinDays = (days) => {
    if (days.length <= 1) return days[0] || '';
    if (state.lang === 'ar') return days.length === 2 ? `${days[0]} و${days[1]}` : `${days.slice(0, -1).join('، ')} و${days.at(-1)}`;
    return days.length === 2 ? `${days[0]} and ${days[1]}` : `${days.slice(0, -1).join(', ')}, and ${days.at(-1)}`;
  };
  return {
    start: formatScheduleDate(first.parsedDate),
    end: formatScheduleDate(last.parsedDate),
    days: joinDays(uniqueDays),
    time: scheduleTimeSummary(sessions)
  };
}

function offerIsActive(cohort) {
  if (!cohort?.offer?.enabled || !(Number(cohort.offer.price) >= 0)) return false;
  if (!cohort.offer.endsAt) return true;
  const end = parseSessionDate(cohort.offer.endsAt) || new Date(`${cohort.offer.endsAt}T23:59:59`);
  return !Number.isNaN(end?.getTime?.()) && end >= todayStart();
}

function publicPaymentMessage(cohort) {
  const configured = localized(cohort?.paymentInstructions).trim();
  if (!configured) return txt('paymentText');
  if (/يدوي|manual|admin|الإدارة\s*(تتحقق|تؤكد)/i.test(configured)) return txt('paymentText');
  return configured;
}

function certificateInfo(course = {}) {
  const raw = course.certificate || {};
  const title = localized(raw.title) && !/X Academy/i.test(localized(raw.title)) ? localized(raw.title) : 'International Attendance Certificate';
  const note = localized(raw.note) || txt('certificateSub');
  const issuer = localized(raw.issuer) || (state.lang === 'ar' ? 'تصدر من Liverpool College For International Studies (LPCIS).' : 'Issued by Liverpool College For International Studies (LPCIS).');
  const imageUrl = raw.imageUrl || './assets/img/lpcis-certificate.png';
  const recognitions = raw.recognitions?.[state.lang] || raw.recognitions?.ar || [
    state.lang === 'ar' ? 'Liverpool College For International Studies (LPCIS)' : 'Liverpool College For International Studies (LPCIS)',
    'CPD Approved Provider',
    'QCET-UK',
    'HCB UK',
    'ISO',
    state.lang === 'ar' ? 'وأختام اعتماد ومراجع دولية إضافية ظاهرة على الشهادة' : 'Additional international seals and references shown on the certificate'
  ];
  return {
    enabled: raw.enabled !== false,
    title,
    note,
    issuer,
    imageUrl,
    recognitions
  };
}

function trainingPoints() {
  return state.lang === 'ar'
    ? ['تطبيق عملي داخل الجلسة', 'أمثلة مرتبطة بالعمل', 'انتقال واضح من الأساس إلى التطبيق']
    : ['Hands-on practice inside the session', 'Examples tied to real work', 'A clear progression from foundation to application'];
}

function saveDraft() {
  localStorage.setItem('xa_registration_draft', JSON.stringify(state.form));
}

async function loadRemoteData() {
  try {
    const [courseSnap, cohortSnap, settingsSnap] = await Promise.all([
      getDocs(collection(db, 'courses')),
      getDocs(collection(db, 'cohorts')),
      getDoc(doc(db, 'siteSettings', 'system'))
    ]);

    const remoteCourses = courseSnap.docs.map((item) => ({ id: item.id, ...item.data() }));
    const remoteCohorts = cohortSnap.docs.map((item) => ({ id: item.id, ...item.data() }));
    const defaultsSeeded = settingsSnap.exists() && Number(settingsSnap.data()?.defaultsSeedVersion || 0) >= 2;

    if (defaultsSeeded) {
      state.courses = remoteCourses;
      state.cohorts = remoteCohorts;
    } else {
      if (remoteCourses.length) {
        const byId = new Map(DEFAULT_COURSES.map((course) => [course.id, course]));
        remoteCourses.forEach((course) => byId.set(course.id, course));
        state.courses = [...byId.values()];
      }
      if (remoteCohorts.length) {
        const byId = new Map(DEFAULT_COHORTS.map((cohort) => [cohort.id, cohort]));
        remoteCohorts.forEach((cohort) => byId.set(cohort.id, cohort));
        state.cohorts = [...byId.values()];
      }
    }
  } catch (error) {
    console.warn('Using built-in fallback data.', error);
  }
}

function trackingBase() {
  const params = new URLSearchParams(location.search);
  return {
    visitorId: state.visitorId,
    sessionId: state.sessionId,
    page: location.pathname,
    language: state.lang,
    courseId: state.course?.id || '',
    cohortId: state.cohort?.id || '',
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || ''
  };
}

async function track(event, extra = {}) {
  try {
    await addDoc(collection(db, 'visitorEvents'), {
      event,
      timestamp: new Date().toISOString(),
      ...trackingBase(),
      ...extra
    });
  } catch {}
}

async function logVisit() {
  if (sessionStorage.getItem('xa_visit_logged')) return;
  const device = /Mobi|Android|iPhone/i.test(navigator.userAgent)
    ? 'Mobile'
    : /iPad|Tablet/i.test(navigator.userAgent)
      ? 'Tablet'
      : 'Desktop';

  try {
    await addDoc(collection(db, 'visitors'), {
      timestamp: new Date().toISOString(),
      ...trackingBase(),
      returningVisitor: state.returning,
      url: location.href,
      referrer: document.referrer || 'Direct',
      language: navigator.language || '',
      device,
      platform: navigator.platform || '',
      userAgent: navigator.userAgent || '',
      screen: `${screen.width}×${screen.height}`,
      viewport: `${innerWidth}×${innerHeight}`
    });
    sessionStorage.setItem('xa_visit_logged', '1');
  } catch {}
}

function startLoader() {
  const finalText = 'LEARN. ANALYSE. LEAD.';
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-?/';
  app.innerHTML = `
    <div class="loader" id="loader">
      <div class="scramble" aria-label="${finalText}">
        <span aria-hidden="true" id="scramble"></span>
      </div>
    </div>
    <div id="main"></div>
  `;

  const scrambleEl = document.getElementById('scramble');
  if (prefersReducedMotion) {
    scrambleEl.textContent = finalText;
    setTimeout(finishLoader, 100);
    return;
  }

  const started = performance.now();
  const frameSpeed = 38;
  const settleDelay = 55;

  function frame(now) {
    const elapsed = now - started;
    let output = '';

    for (let i = 0; i < finalText.length; i += 1) {
      const char = finalText[i];
      const deadline = 250 + (i * settleDelay);
      if (char === ' ' || char === '.') {
        output += char;
      } else if (elapsed >= deadline) {
        output += char;
      } else {
        output += glyphs[Math.floor((elapsed / frameSpeed + i * 7) % glyphs.length)];
      }
    }

    scrambleEl.textContent = output;
    if (elapsed < 250 + finalText.length * settleDelay + 260) {
      requestAnimationFrame(frame);
    } else {
      scrambleEl.textContent = finalText;
      setTimeout(finishLoader, 160);
    }
  }

  requestAnimationFrame(frame);
}

function finishLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  loader.classList.add('out');
  setTimeout(() => loader.remove(), 420);
  renderMain();
}

let secretClicks = 0;
let secretTimer;

function shell(content) {
  const dirClass = state.lang === 'en' ? 'screen en' : 'screen';
  return `
    <div class="${dirClass}">
      <header class="topbar">
        <button class="brand" id="brand" type="button">
          <span class="brand-mark">X</span>
          <span class="brand-copy">
            <b>X Academy</b>
            <small>Learn. Analyse. Lead.</small>
          </span>
        </button>
        <div class="top-actions">
          <button class="lang" id="lang" type="button">${state.lang === 'ar' ? 'EN' : 'AR'}</button>
        </div>
      </header>
      ${content}
    </div>
  `;
}

function homeView() {
  return shell(`
    <main class="home-v11">
      <section class="home-v11-copy">
        <span class="home-v11-kicker">X ACADEMY · LEARN. ANALYSE. LEAD.</span>
        <h1>${copy(`مش دورة جديدة.<br><em>طريقة شغل أذكى.</em>`, `Not another course.<br><em>A smarter way to work.</em>`)}</h1>
        <p>${copy(`تعلّم مهارة تستخدمها من أول يوم في شغلك، بتجربة عملية مصممة لتخليك تفهم، تطبّق، وتبني شيئًا فعليًا.`, `Learn a skill you can use from day one at work, through a practical experience designed to help you understand, apply, and build something real.`)}</p>
        <div class="home-v11-actions">
          <button class="primary home-v11-cta" data-action="start" type="button">
            <span class="home-v11-cta-label">${copy(`اختر مهارتك`, `Choose your skill`)}</span>
            <span class="home-v11-cta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M5 12h13"></path>
                <path d="m14 7 5 5-5 5"></path>
              </svg>
            </span>
          </button>
        </div>
        <div class="home-v11-proof" aria-label="${copy(`لماذا X Academy`, `Why X Academy`)}">
          <div class="home-proof-item">
            <span class="home-proof-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M4 6.5h16v11H4z"></path><path d="M8 20h8"></path><path d="M9 4h6"></path></svg>
            </span>
            <span class="home-proof-copy"><b>${copy(`عملي`, `Hands-on`)}</b><small>${copy(`تطبيق أثناء التعلم`, `practice while learning`)}</small></span>
          </div>
          <div class="home-proof-item">
            <span class="home-proof-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"></circle><circle cx="16.5" cy="9" r="2.5"></circle><path d="M3.5 19c.4-4 2.4-6 5.5-6s5.1 2 5.5 6"></path><path d="M14.5 14c2.9.2 4.8 1.9 5 5"></path></svg>
            </span>
            <span class="home-proof-copy"><b>${copy(`مباشر`, `Clear`)}</b><small>${copy(`شرح بدون تعقيد`, `straightforward learning`)}</small></span>
          </div>
          <div class="home-proof-item">
            <span class="home-proof-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 7V5.5C8 4.7 8.7 4 9.5 4h5c.8 0 1.5.7 1.5 1.5V7"></path><rect x="3" y="7" width="18" height="12" rx="2"></rect><path d="M3 12h18"></path><path d="M10 12v2h4v-2"></path></svg>
            </span>
            <span class="home-proof-copy"><b>${copy(`واقعي`, `Real work`)}</b><small>${copy(`سيناريوهات من الشغل`, `work-based scenarios`)}</small></span>
          </div>
        </div>
        <section class="home-v11-orgs" aria-label="${copy(`4000+ متدرب وثقوا بنا`, `Trusted by 4,000+ learners`)}">
          <div class="home-v11-orgs-copy">
            <b><strong>4000+</strong> ${copy(`متدرب وثقوا بنا`, `learners trusted us`)}</b>
            <small>${copy(`ومن بينهم محترفون يعملون في شركات ومؤسسات رائدة.`, `Including professionals working across leading companies and organizations.`)}</small>
          </div>
          <div class="home-v11-orgs-marquee" aria-label="${copy(`نماذج من جهات عمل متدربينا`, `Examples of learner workplaces`)}">
            <div class="home-v11-orgs-track">
              <div class="home-v11-orgs-set">
                <span class="org-logo org-dad"><img src="./assets/img/organizations/dar-al-dawaa.png" alt="Dar Al-Dawaa" loading="lazy"></span>
                <span class="org-logo org-orange"><img src="./assets/img/organizations/orange.png" alt="Orange" loading="lazy"></span>
                <span class="org-logo org-coderz"><img src="./assets/img/organizations/coderz.png" alt="Coderz" loading="lazy"></span>
                <span class="org-logo org-unrwa"><img src="./assets/img/organizations/unrwa.png" alt="UNRWA" loading="lazy"></span>
                <span class="org-logo org-opensooq"><img src="./assets/img/organizations/opensooq.png" alt="OpenSooq" loading="lazy"></span>
                <span class="org-logo org-stc"><img src="./assets/img/organizations/stc.svg" alt="stc" loading="lazy"></span>
              </div>
              <div class="home-v11-orgs-set" aria-hidden="true">
                <span class="org-logo org-dad"><img src="./assets/img/organizations/dar-al-dawaa.png" alt="Dar Al-Dawaa" loading="lazy"></span>
                <span class="org-logo org-orange"><img src="./assets/img/organizations/orange.png" alt="Orange" loading="lazy"></span>
                <span class="org-logo org-coderz"><img src="./assets/img/organizations/coderz.png" alt="Coderz" loading="lazy"></span>
                <span class="org-logo org-unrwa"><img src="./assets/img/organizations/unrwa.png" alt="UNRWA" loading="lazy"></span>
                <span class="org-logo org-opensooq"><img src="./assets/img/organizations/opensooq.png" alt="OpenSooq" loading="lazy"></span>
                <span class="org-logo org-stc"><img src="./assets/img/organizations/stc.svg" alt="stc" loading="lazy"></span>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section class="home-v11-visual" aria-label="${txt(`heroImageAlt`)}">
        <div class="home-v11-photo"><img src="./assets/img/hero-workspace.webp" alt="${txt(`heroImageAlt`)}"></div>
        <div class="home-v11-float home-v11-float-a"><span>WATCH</span><b>→</b><span>DO</span><b>→</b><span>CHECK</span></div>
        <div class="home-v11-float home-v11-float-b"><small>${copy(`الهدف`, `THE GOAL`)}</small><strong>${copy(`مهارة تستخدمها، مش معلومة تحفظها.`, `A skill you use, not a fact you memorize.`)}</strong></div>
        <span class="home-v11-index">01</span>
      </section>
    </main>
  `);
}

function courseCard(course) {
  const currentStatus = statusLabel(courseDisplayStatus(course));
  const logo = course.logo || (course.id === `excel` ? `./assets/img/excel-mark.svg` : course.id === `powerbi` ? `./assets/img/powerbi-mark.svg` : `./assets/img/course-default-mark.svg`);
  const experience = experienceFor(course);
  const why = course.id === `excel`
    ? localized(course.promise)
    : course.id === `powerbi`
      ? copy(`لربط البيانات، بناء Model، وتقارير تفاعلية`, `For connected data, modeling, and interactive reporting`)
      : localized(course.fit);
  return `
    <button class="course-card course-card-v11 course-${experience.accent}" data-course="${course.id}" type="button">
      <div class="course-card-v11-top">
        <span class="course-logo"><img src="${logo}" alt="${escapeHtml(localized(course.title))}"></span>
        <span class="course-state">${currentStatus}</span>
      </div>
      <div class="course-card-v11-body">
        <span class="course-card-v11-kicker">${experience.signal}</span>
        <h3 class="course-card-title">${localized(course.title)}</h3>
        <p>${why}</p>
      </div>
      <div class="course-card-v11-flow">
        ${experience.pipeline.slice(0, 4).map((item) => `<span><i>${item.code}</i>${item.label}</span>`).join(``)}
      </div>
      <div class="course-card-v11-action"><span>${copy(`اعرف إذا كانت مناسبة لك`, `See if it fits you`)}</span><b>${state.lang === `ar` ? `←` : `→`}</b></div>
    </button>
  `;
}

function coursesView() {
  const list = visibleCourses();
  return shell(`
    <main class="journey journey-v11">
      <section class="journey-card">
        <div class="journey-head">
          <span class="eyebrow">${copy(`خطوتك الأولى`, `YOUR FIRST STEP`)}</span>
          <span class="progress-copy">01</span>
        </div>
        <div class="progress-line"><i style="width:10%"></i></div>
        <div class="stage course-selection-stage">
          <div class="stage-inner">
            <div class="selection-intro">
              <span class="section-kicker">${copy(`اختر المشكلة التي تريد حلها`, `CHOOSE THE PROBLEM TO SOLVE`)}</span>
              <h2>${copy(`أي نوع من الشغل تريد أن يصبح أذكى؟`, `What kind of work do you want to make smarter?`)}</h2>
              <p class="lead">${txt(`chooseSub`)}</p>
            </div>
            <div class="course-grid course-grid-v11">
              ${list.map((course) => courseCard(course)).join(``) || `<p>${txt(`registerClosed`)}</p>`}
            </div>
          </div>
        </div>
        <div class="navrow navrow-v11 single-back">
          <button class="secondary" data-action="home" type="button">${txt(`back`)}</button>
        </div>
      </section>
    </main>
  `);
}

function buildSteps() {
  const course = state.course || {};
  const steps = [`overview`, ...((course.id===`excel` ? excelHandheld : compactLayout) ? [`demo`] : []), `project`, `trainer`];
  const outcomes = course.outcomes?.[state.lang] || course.outcomes?.ar || [];
  const modules = course.modules?.[state.lang] || course.modules?.ar || [];
  const cert = certificateInfo(course);

  if (outcomes.length) steps.push(...(compactLayout && course.id!==`excel` ? outcomes.map((_,index)=>`outcomes-${index}`) : [`outcomes`]));
  if (modules.length) steps.push('curriculum');

  const registrationAvailable = course.visibility === 'open' && state.cohort && isPublicRun(state.cohort);
  if (registrationAvailable) {
    steps.push(`schedule`);
    if(!useExcelCalendar(course,state.cohort)) for(let i=0;i<Math.ceil((state.cohort.sessions?.length || 0)/5);i++) steps.push(`sessions-${i}`);
  }
  if (cert.enabled) steps.push(`certificate`, ...(compactLayout ? [`certificate-details`] : []));

  if (!registrationAvailable) return [...steps, 'availability'];

  steps.push('register');
  if (isFull()) return [...steps, 'waiting'];
  return [...steps, 'review', 'confirmation'];
}

function useExcelCalendar(course,cohort) {
  const sessions=datedSessions(cohort);
  return course?.id === `excel` && sessions.length > 0 && sessions.length <= 10
    && sessions.length === cohort.sessions?.length && new Set(sessions.map(item=>String(item.time||'').trim())).size === 1;
}

function renderExcelCalendar(cohort, meta, hours) {
  const sessions=datedSessions(cohort);
  const localTime=state.lang === `ar` ? meta.time : meta.time.replace(/مساء[ً]?/g,'PM').replace(/صباح(?:ا|اً|ً)?/g,'AM');
  return `<section class="xa-calendar">
    <header class="xa-calendar-head"><div><span class="section-kicker">${copy('مجموعة التدريب','TRAINING COHORT')}</span><h2>${copy('المواعيد والرسوم','Schedule and fee')}</h2><p>${escapeHtml(localized(cohort.name))}</p></div>${feeMarkup(cohort,true)}</header>
    <div class="xa-calendar-time"><b>${sessions.length} ${copy('جلسات','sessions')} · ${hours || '—'} ${copy('ساعة','hours')}</b><span>${escapeHtml(localTime)} · ${copy('بتوقيت عمان','Amman time')}</span></div>
    <ol class="xa-calendar-list" aria-label="${copy('كل مواعيد الجلسات','All session dates')}">${sessions.map((item,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><div><b>${scheduleDayName(item.parsedDate)}</b><time dir="ltr" datetime="${item.date.split('-').reverse().join('-')}">${escapeHtml(item.date)}</time></div></li>`).join('')}</ol>
  </section>`;
}

function feeMarkup(cohort, compact = false) {
  const offerOn = offerIsActive(cohort);
  const amount = offerOn ? cohort?.offer?.price : cohort?.price;
  return `
    <div class="fee-card ${compact ? 'compact' : ''}">
      <div>
        <span>${txt('fee')}</span>
        <strong>${amount ?? '—'} <small>${cohort?.currency || 'JOD'}</small></strong>
      </div>
      ${offerOn ? `<div class="fee-offer"><b>${localized(cohort.offer.title) || txt('offer')}</b><span>${cohort.price} ${cohort.currency || 'JOD'}</span>${cohort.offer.endsAt ? `<small>${txt('until')} ${cohort.offer.endsAt}</small>` : ''}</div>` : ''}
    </div>
  `;
}

function stageContent(key) {
  const course = state.course;
  const cohort = state.cohort;
  const experience = experienceFor(course);

  if(key === `demo`) return course.id === `excel` ? excelSalesPreview(state.lang) : studioReport({course,lang:state.lang});
  if(key === `project`) return course.id === `excel` ? excelSalesProject(state.lang) : studioProject({course,lang:state.lang});
  if(key === `trainer`) return studioTrainer({lang:state.lang,whatsapp:brand.whatsapp});
  if(key.startsWith(`sessions-`)) {
    const page=Number(key.split(`-`)[1]);
    return `<span class="section-kicker">${copy(`جدول التدريب`,`TRAINING CALENDAR`)}</span>
      <h2>${copy(`مواعيد الجلسات`,`Session dates`)}</h2>
      <p class="lead">${localized(cohort?.name)} · ${copy(`الجلسات`,`Sessions`)} ${page*5+1} - ${Math.min((page+1)*5,cohort?.sessions?.length||0)}</p>
      <div class="schedule-list-v11 session-page">${(cohort?.sessions || []).slice(page*5,(page+1)*5).map((session,index)=>`
        <div class="schedule-session-v11"><span>${String(page*5+index+1).padStart(2,`0`)}</span><b>${session.day || ``}</b><small>${session.date || ``}</small><em>${session.time || ``}</em></div>`).join(``)}</div>`;
  }
  if (key === `overview` && (/\/catalog(?:-preview)?\.html$/).test(location.pathname) && course.id === `excel`) return excelSalesOverview({course,cohort,lang:state.lang,meta:scheduleMeta(cohort),hours:durationHours(),compact:excelHandheld});

  if (key === `overview` && (/\/catalog(?:-preview)?\.html$/).test(location.pathname)) return studioOverview({course, cohort, lang: state.lang, meta: scheduleMeta(cohort), hours: durationHours(), fee: feeMarkup(cohort, true), available: buildSteps().includes(`register`), compact: compactLayout});

  if (key === `overview`) {
    return `
      <div class="stage-title-row">
        <div>
          <span class="section-kicker">${experience.signal}</span>
          <h2>${courseQuestion(course)}</h2>
          <p class="lead">${experience.decision}</p>
        </div>
        <div class="course-badge-large"><img src="${course.logo || `./assets/img/course-default-mark.svg`}" alt=""><span>${localized(course.shortTitle)}</span></div>
      </div>
      <div class="fit-v11">
        <div class="fit-scenarios">
          <span class="fit-label">${copy(`ستعرف نفسك هنا إذا...`, `YOU'LL RECOGNIZE YOURSELF IF...`)}</span>
          ${experience.scenarios.map((item, index) => `
            <div class="fit-scenario"><b>${String(index + 1).padStart(2, `0`)}</b><p>${item}</p></div>
          `).join(``)}
        </div>
        <div class="process-card process-${experience.accent}">
          <span>${copy(`ما الذي سنغيّره؟`, `WHAT CHANGES?`)}</span>
          <strong>${experience.signal}</strong>
          <div class="process-flow">
            ${experience.pipeline.map((item, index) => `<div><i>${item.code}</i><b>${item.label}</b>${index < experience.pipeline.length - 1 ? `<em>${state.lang === `ar` ? `←` : `→`}</em>` : ``}</div>`).join(``)}
          </div>
          <small>${localized(course.intro)}</small>
        </div>
      </div>
    `;
  }

  if (key === `outcomes` || key.startsWith(`outcomes-`)) {
    const outcomes = course.outcomes?.[state.lang] || course.outcomes?.ar || [];
    if(course.id===`excel`) return renderExcelOutcomes({lang:state.lang,items:outcomes,handheld:excelHandheld});
    const allRows = outcomes.map((item, index) => ({ before: experience.before[index] || copy(`قبل`, `Before`), after: experience.after[index] || item, source: item, number:index+1 }));
    const rows = key === `outcomes` ? allRows : allRows.slice(Number(key.split(`-`)[1]),Number(key.split(`-`)[1])+1);
    return `
      <span class="section-kicker">${experience.outcomeTag}</span>
      <h2>${copy(`الفرق الذي يجب أن تشعر به في شغلك`, `The difference you should feel at work`)}</h2>
      <p class="lead">${copy(`مش هدفنا تحفظ أدوات. هدفنا تتغير طريقة تنفيذك للشغل.`, `The goal is not to memorize tools. It is to change how you execute the work.`)}</p>
      <div class="shift-board">
        ${rows.map((row, index) => `
          <div class="shift-row">
            <span class="shift-num">${String(row.number).padStart(2,`0`)}</span>
            <div class="shift-before"><small>${copy(`قبل`, `BEFORE`)}</small><b>${row.before}</b></div>
            <span class="shift-arrow">${state.lang === `ar` ? `←` : `→`}</span>
            <div class="shift-after"><small>${copy(`بعد`, `AFTER`)}</small><b>${row.after}</b><p>${row.source}</p></div>
          </div>
        `).join(``)}
      </div>
      <div class="method-strip"><b>WATCH</b><span>30–60s</span><i>→</i><b>DO</b><span>2–4m</span><i>→</i><b>CHECK</b><span>${copy(`مع المدرب`, `with trainer`)}</span></div>
    `;
  }

  if (key === `curriculum`) {
    const modules = course.modules?.[state.lang] || course.modules?.ar || [];
    if(course.id===`excel`) return renderExcelCurriculum({lang:state.lang,items:modules,handheld:excelHandheld});
    return `
      <span class="section-kicker">${copy(`خريطة التعلم`, `LEARNING MAP`)}</span>
      <h2>${copy(`كل مرحلة تبني التي بعدها`, `Every stage earns the next one`)}</h2>
      <p class="lead">${txt(`curriculumStageSub`)}</p>
      <div class="roadmap-v11 roadmap-${experience.accent}">
        ${modules.map((module, index) => `
          <article class="roadmap-step">
            <div class="roadmap-top"><span>${module.n}</span><i>${String(Math.round(((index + 1) / modules.length) * 100)).padStart(2, `0`)}%</i></div>
            <h3>${module.title}</h3>
            <p>${module.detail}</p>
            <div class="roadmap-line"></div>
          </article>
        `).join(``)}
      </div>
      <div class="curriculum-output">
        <span>${copy(`الناتج النهائي`, `FINAL OUTPUT`)}</span>
        <b>${course.id === `excel` ? copy(`ملف عمل أذكى + Dashboard قابل للتحديث`, `A smarter workbook + refreshable dashboard`) : course.id === `powerbi` ? copy(`Data Model + Measures + Interactive Report`, `Data model + measures + interactive report`) : localized(course.promise)}</b>
      </div>
    `;
  }

  if (key === `schedule`) {
    const meta = scheduleMeta(cohort);
    const hours = durationHours();
    if(useExcelCalendar(course,cohort)) return renderExcelCalendar(cohort,meta,hours);
    return `
      <span class="section-kicker">${copy(`قبل أن تحجز`, `BEFORE YOU BOOK`)}</span>
      <h2>${txt(`scheduleInvestment`)}</h2>
      ${cohort ? `
        <div class="schedule-hero-v11">
          <div>
            <span>${localized(cohort.name)}</span>
            <strong>${meta.start || `—`} <i>→</i> ${meta.end || `—`}</strong>
            <p>${scheduleNarrative(cohort)}</p>
          </div>
          ${feeMarkup(cohort, true)}
        </div>
        <div class="schedule-metrics-v11">
          <div><small>${txt(`sessions`)}</small><b>${cohort.sessions?.length || 0}</b></div>
          <div><small>${txt(`hours`)}</small><b>${hours ?? `—`}</b></div>
          <div><small>${txt(`trainingDays`)}</small><b>${meta.days || `—`}</b></div>
          <div><small>${copy(`الوقت`, `Time`)}</small><b>${meta.time || scheduleTimeSummary(cohort.sessions) || `—`}</b></div>
        </div>

      ` : `<p class="lead">${txt(`registerClosedText`)}</p>`}
    `;
  }

  if (key === `certificate` || key === `certificate-details`) {
    const cert = certificateInfo(course);
    const actualImage = course.id === `excel` && cert.imageUrl;
    return `
      <span class="section-kicker">${copy(`إثبات الإنجاز`, `PROOF OF COMPLETION`)}</span>
      <h2>${txt(`certificate`)}</h2>
      <p class="lead">${cert.note}</p>
      <div class="certificate-v11">
        <div class="certificate-preview-v11 ${actualImage ? `has-image` : `is-generic`}">
          ${actualImage ? `<a class="xa-certificate-full" href="${escapeHtml(cert.imageUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${copy('افتح صورة الشهادة بالحجم الكامل','Open the full-size certificate')}"><img src="${escapeHtml(cert.imageUrl)}" alt="${escapeHtml(cert.title)}"></a>` : `
            <div class="credential-abstract">
              <span>X ACADEMY</span>
              <small>${copy(`صورة توضيحية للشهادة`, `CERTIFICATE PREVIEW`)}</small>
              <strong>${cert.title}</strong>
              <p>Liverpool College For International Studies</p>
              <div><i></i><i></i><i></i></div>
            </div>
          `}
        </div>
        <div class="certificate-info-v11">
          <div><small>${txt(`certificateIssuer`)}</small><b>${cert.issuer}</b></div>
          <div><small>${copy(`ما الظاهر على الشهادة؟`, `WHAT APPEARS ON THE CERTIFICATE?`)}</small><div class="recognition-list-v11">${cert.recognitions.map((item) => `<span>${item}</span>`).join(``)}</div></div>
          <div class="certificate-value-v11"><small>${txt(`certificateBenefit`)}</small><p>${txt(`certificateBenefitText`)}</p></div>
        </div>
      </div>
    `;
  }

  if (key === `availability`) {
    const comingSoon = course.visibility === `information` || (course.visibility === `open` && !state.cohort);
    const title = comingSoon ? txt(`upcoming`) : txt(`registerClosed`);
    return `
      <div class="success success-v11">
        <span class="success-index">X</span>
        <h2>${title}</h2>
        <p>${txt(`registerClosedText`)}</p>
        <a class="whatsapp" href="${brand.whatsapp}" target="_blank" rel="noreferrer">${txt(`whatsapp`)}</a>
      </div>
    `;
  }

  if (key === `register`) {
    return `
      <span class="section-kicker">${copy(`طلب المقعد`, `REQUEST YOUR SEAT`)}</span>
      <h2>${txt(`registerDetails`)}</h2>
      <p class="lead">${copy(`أربع معلومات فقط. بعدها سترى ملخص طلبك كاملًا قبل الإرسال.`, `Just four details. You will review the complete request before submitting.`)}</p>
      <div class="registration-v11">
        <div class="registration-context-v11">
          <span>${localized(course.shortTitle)}</span>
          <b>${localized(course.title)}</b>
          <p>${localized(cohort?.name) || ``}</p>
          ${course.id === `excel` ? `` : feeMarkup(cohort, true)}
          <small>${txt(`privacy`)}</small>
        </div>
        <div class="registration-form registration-form-v11" id="registration-form">
          <label class="form-field"><span>${state.lang === `ar` ? `الاسم` : `Name`}</span><input id="reg-name" type="text" dir="auto" autocomplete="name" value="${escapeHtml(state.form.name || ``)}" placeholder="${copy('الاسم الكامل','Full name')}"></label>
          <label class="form-field"><span>${txt(`email`)}</span><input id="reg-email" type="email" autocomplete="email" value="${escapeHtml(state.form.email || ``)}" placeholder="${txt(`emailPh`)}" dir="ltr"></label>
          <div class="form-field phone-form-field"><span>${txt(`mobile`)}</span><div class="phone-row compact-phone"><div class="country-box"><button class="country-btn" id="country-btn" type="button" aria-expanded="${state.countryOpen}" aria-haspopup="listbox">${flagImage(state.country)}<b>${state.country.code}</b><span class="country-name">${state.lang === `ar` ? state.country.ar : state.country.en}</span></button>${state.countryOpen ? countryPicker() : ``}</div><input id="reg-mobile" aria-label="${txt(`mobile`)}" class="phone-input" inputmode="tel" autocomplete="tel-national" value="${escapeHtml(state.form.mobile || ``)}" placeholder="${copy('79 123 4567','79 123 4567')}" dir="ltr"></div></div>
          <label class="form-field"><span>${txt(`jobTitle`)}</span><input id="reg-title" type="text" dir="auto" autocomplete="organization-title" value="${escapeHtml(state.form.title || ``)}" placeholder="${copy('مثال: مندوب مبيعات','e.g. Sales Representative')}"></label>
          <div class="error" id="field-error" role="alert" aria-live="polite"></div>
        </div>
      </div>
    `;
  }

  if (key === `review`) {
    return `
      <span class="section-kicker">${copy(`آخر خطوة`, `FINAL CHECK`)}</span>
      <h2>${txt(`review`)}</h2>
      <p class="lead">${copy(`راجع كل شيء مرة واحدة. لن يتم الدفع الآن.`, `Review everything once. No payment is taken at this step.`)}</p>
      <div class="review-v11">
        <div class="review-sheet-v11">
          <div class="review-sheet-head"><span>${localized(course.shortTitle)}</span><b>${localized(course.title)}</b></div>
          <div class="review-line"><small>${txt(`cohort`)}</small><b>${localized(cohort?.name)}</b></div>
          <div class="review-line"><small>${state.lang === `ar` ? `الاسم` : `Name`}</small><b>${escapeHtml(state.form.name || ``)}</b></div>
          <div class="review-line"><small>${txt(`phone`)}</small><b dir="ltr">${state.country.code} ${escapeHtml(nationalMobile(state.form.mobile, state.country.code))}</b></div>
          <div class="review-line"><small>${txt(`jobTitle`)}</small><b>${escapeHtml(state.form.title || ``)}</b></div>
          <div class="review-line"><small>Email</small><b>${escapeHtml(state.form.email || ``)}</b></div>
        </div>
        <div class="review-action-v11">
          ${course.id === `excel` ? `` : feeMarkup(cohort)}
          <div class="next-note next-note-v11"><small>${txt(`paymentBoxTitle`)}</small><b>${copy(`أرسل الطلب الآن، وأكمل التسجيل مع مسؤول X Academy.`, `Submit now, then complete registration with X Academy.`)}</b><p>${publicPaymentMessage(cohort)}</p></div>
        </div>
      </div>
      ${state.error ? `<div class="error" role="alert">${state.error}</div>` : ``}
    `;
  }

  if (key === `waiting`) {
    return state.submittedStatus === `waiting-list`
      ? `<div class="success success-v11"><div class="success-check">✓</div><h2>${txt(`waitingSuccess`)}</h2><p>${txt(`waitingText`)}</p><a class="whatsapp" href="${brand.whatsapp}" target="_blank" rel="noreferrer">${txt(`whatsapp`)}</a></div>`
      : `<h2>${txt(`waitingList`)}</h2><p class="lead">${txt(`waitingText`)}</p>${state.error ? `<div class="error" role="alert">${state.error}</div>` : ``}`;
  }

  if (key === `confirmation`) {
    return `
      <div class="success success-v11">
        <div class="success-check">✓</div>
        <span class="section-kicker">${copy(`تم`, `DONE`)}</span>
        <h2>${txt(`success`)}</h2>
        <p>${txt(`successText`)}</p>
        <div class="confirmation-flow-v11"><span class="done">${copy(`استلام الطلب`, `Request received`)}</span><i>→</i><span>${copy(`تواصل مسؤول التسجيل`, `Registration follow-up`)}</span><i>→</i><span>${copy(`تأكيد المقعد`, `Seat confirmation`)}</span></div>
        <a class="whatsapp" href="${brand.whatsapp}" target="_blank" rel="noreferrer">${txt(`whatsapp`)}</a>
      </div>
    `;
  }

  return ``;
}

function flagImage(country) {
  return `<img class="flag-chip" src="${country.flagUrl}" alt="">`;
}

function countryPicker() {
  return `
    <div class="country-pop" id="country-pop">
      <input id="country-search" placeholder="${txt('countrySearch')}">
      ${ARAB_COUNTRIES.map((country) => `
        <button class="country-option" data-country="${country.code}" type="button">
          ${flagImage(country)}
          <code>${country.code}</code>
          <span>${state.lang === 'ar' ? country.ar : country.en}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[char]));
}

function journeyView() {
  const steps = buildSteps();
  const key = steps[state.step] || steps[0];
  const percent = ((state.step + 1) / steps.length) * 100;
  const isFinal = key === `confirmation` || key === `availability` || (key === `waiting` && state.submittedStatus === `waiting-list`);
  const nextText = key === `review` ? txt(`submit`) : key === `waiting` ? txt(`waitingList`) : nextStepLabel(key);

  return shell(`
    <main class="journey journey-v11 course-theme-${state.course?.id || `generic`}">
      <section class="journey-card">
        <div class="journey-head">
          <span class="eyebrow"><img src="${state.course?.logo || `./assets/img/course-default-mark.svg`}" alt=""> ${localized(state.course.shortTitle)}</span>
          <span class="guided-progress" aria-live="polite"><b>${copy(`الخطوة`, `Step`)} ${state.step + 1} ${copy(`من`, `of`)} ${steps.length}</b><span>${studioStepName(key)}</span></span>
        </div>
        <div class="progress-line" role="progressbar" aria-label="${copy(`تقدم الرحلة`, `Journey progress`)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(percent)}"><i style="width:${percent}%"></i></div>
        <div class="stage" data-step="${key}">
          <div class="stage-inner" tabindex="-1">${stageContent(key)}</div>
        </div>
        <div class="navrow navrow-v11">
          ${state.step > 0 && key !== `confirmation` ? `<button class="secondary" data-action="back" type="button" ${state.submitting ? `disabled` : ``}>${key === `review` ? copy(`تعديل البيانات`, `Edit details`) : txt(`back`)}</button>` : state.step === 0 ? `<button class="secondary xa-course-switch" data-action="choose-course" type="button">${copy(`الدورات`,`Courses`)}</button>` : ``}
          ${isFinal
            ? `<button class="primary" data-action="restart" type="button">${txt(`restart`)}</button>`
            : `<button class="primary" data-action="next" type="button" ${state.submitting ? `disabled` : ``}>${state.submitting ? txt(`loading`) : nextText}</button>`}
        </div>
      </section>
    </main>
  `);
}


function fitElementInside(element, container) {
  if (!element || !container) return;

  element.style.setProperty('--fit-scale', '1');

  // The element is absolutely positioned, so its natural dimensions can be
  // measured without affecting the stage layout or creating an internal scroll area.
  const style = getComputedStyle(element);
  const top = parseFloat(style.top) || 0;
  const naturalW = Math.max(1, element.scrollWidth);
  const naturalH = Math.max(1, element.scrollHeight);

  const availableW = Math.max(1, container.clientWidth);
  const availableH = Math.max(1, container.clientHeight - top - 8);

  const scaleW = availableW / naturalW;
  const scaleH = availableH / naturalH;
  const scale = Math.max(0.02, Math.min(1, scaleW, scaleH) * 0.975);

  element.style.setProperty('--fit-scale', scale.toFixed(4));
}

function mapStudioStep(key, steps) {
  if(steps.includes(key)) return key;
  if(key === `demo`) return `overview`;
  if(key === `outcomes` || key?.startsWith(`outcomes-`)) return steps.includes(`outcomes`) ? `outcomes` : `outcomes-0`;
  if(key === `certificate-details`) return `certificate`;
  return `overview`;
}

function fitCurrentScreen() {
  const viewport=window.visualViewport;
  document.documentElement.style.setProperty(`--studio-height`,`${Math.round(viewport?.height || window.innerHeight)}px`);
  const keyboard = document.activeElement?.matches?.(`input`) && viewport && viewport.height < window.innerHeight * .78;
  document.body.classList.toggle(`studio-keyboard`,Boolean(keyboard));
  const nextCompact=matchMedia(`(max-width: 800px), (max-height: 720px)`).matches;
  const nextHandheld=matchMedia(`(max-width: 800px)`).matches;
  if(nextCompact !== compactLayout || nextHandheld !== excelHandheld) {
    const key=buildSteps()[state.step];
    compactLayout=nextCompact;
    excelHandheld=nextHandheld;
    const newSteps=buildSteps();
    state.step=Math.max(0,newSteps.indexOf(mapStudioStep(key,newSteps)));
    if(state.view === `journey`) render();
  }
}

let fitResizeFrame = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(fitResizeFrame);
  fitResizeFrame = requestAnimationFrame(fitCurrentScreen);
});
window.visualViewport?.addEventListener('resize', () => {
  cancelAnimationFrame(fitResizeFrame);
  fitResizeFrame = requestAnimationFrame(fitCurrentScreen);
});
window.addEventListener('load', () => requestAnimationFrame(fitCurrentScreen));
document.fonts?.ready.then(() => requestAnimationFrame(fitCurrentScreen));

let renderedJourneyStep = null;

function renderMain() {
  document.body.classList.toggle(`analytics-studio`, state.view === `journey` && (/\/catalog(?:-preview)?\.html$/).test(location.pathname));
  const main = document.getElementById(`main`) || app;
  main.innerHTML = state.view === `home` ? homeView() : state.view === `courses` ? coursesView() : journeyView();
  bind();
  fitCurrentScreen();
  if ((/\/catalog(?:-preview)?\.html$/).test(location.pathname)) {
    bindStudio(state.lang);
    if (state.course?.id === `excel`) {bindExcelSales(state.lang);bindExcelLearning(main,state.lang);}
  }
  const focusTarget = main.querySelector(`.stage-inner`);
  const stepIdentity = `${state.view}:${state.course?.id || ``}:${state.step}:${state.lang}`;
  if (focusTarget && stepIdentity !== renderedJourneyStep) {
    requestAnimationFrame(() => {
      window.scrollTo({top: 0, left: 0, behavior: `instant`});
      focusTarget.focus({preventScroll: true});
    });
  }
  renderedJourneyStep = stepIdentity;
}

function render() {
  renderMain();
}

function bind() {
  document.getElementById('lang')?.addEventListener('click', () => setLanguage(state.lang === 'ar' ? 'en' : 'ar'));

  document.getElementById('brand')?.addEventListener('click', () => {
    clearTimeout(secretTimer);
    secretClicks += 1;
    if (secretClicks >= 5) {
      location.href = './admin.html';
      return;
    }
    secretTimer = setTimeout(() => { secretClicks = 0; }, 2200);
  });

  document.querySelector('[data-action="start"]')?.addEventListener('click', () => {
    state.view = 'courses';
    track('journey_started');
    render();
  });

  document.querySelector('[data-action="choose-course"]')?.addEventListener('click', () => {
    state.view = 'courses';
    state.step = 0;
    state.course = null;
    state.cohort = null;
    state.countryOpen = false;
    render();
  });

  document.querySelector('[data-action="home"]')?.addEventListener('click', () => {
    state.view = 'home';
    render();
  });

  document.querySelectorAll('[data-course]').forEach((button) => {
    button.addEventListener('click', () => {
      state.course = state.courses.find((course) => course.id === button.dataset.course);
      state.cohort = activeCohort(state.course.id);
      state.step = 0;
      state.submittedStatus = '';
      state.view = 'journey';
      state.countryOpen = false;
      localStorage.setItem('xa_last_course', state.course.id);
      track('course_selected', { courseId: state.course.id });
      render();
    });
  });

  document.querySelector('[data-action="back"]')?.addEventListener('click', () => {
    if (state.step > 0 && !state.submitting) {
      state.step -= 1;
      state.countryOpen = false;
      render();
    }
  });

  document.querySelector('[data-action="restart"]')?.addEventListener('click', () => {
    state.view = 'courses';
    state.step = 0;
    state.course = null;
    state.cohort = null;
    state.form = {};
    state.error = '';
    state.countryOpen = false;
    state.submittedStatus = '';
    localStorage.removeItem('xa_registration_draft');
    render();
  });

  document.querySelector('[data-action="next"]')?.addEventListener('click', nextStep);

  document.getElementById('country-btn')?.addEventListener('click', () => {
    state.countryOpen = !state.countryOpen;
    render();
  });

  document.querySelectorAll('[data-country]').forEach((button) => {
    button.addEventListener('click', () => {
      state.country = ARAB_COUNTRIES.find((country) => country.code === button.dataset.country) || state.country;
      state.countryOpen = false;
      localStorage.setItem('xa_country_code', state.country.code);
      render();
    });
  });

  document.getElementById('country-search')?.addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase();
    document.querySelectorAll('[data-country]').forEach((button) => {
      button.hidden = !button.textContent.toLowerCase().includes(query);
    });
  });

  document.getElementById('reg-mobile')?.addEventListener('input', (event) => {
    const numbersOnly = phoneDigits(event.target.value).slice(0, state.country.code === '+962' ? 14 : 12);
    event.target.value = numbersOnly;
    state.form.mobile = numbersOnly;
    saveDraft();
  });

  [['reg-name', 'name'], ['reg-email', 'email'], ['reg-title', 'title']].forEach(([id, key]) => {
    document.getElementById(id)?.addEventListener('input', (event) => {
      state.form[key] = event.target.value;
      saveDraft();
    });
  });

  document.querySelectorAll('.whatsapp').forEach((link) => {
    link.addEventListener('click', () => track('whatsapp_click'));
  });
}

// Normalize Arabic-Indic/Persian digits before filtering pasted or typed phone numbers.
function phoneDigits(value) {
  return String(value ?? '').replace(/[\u0660-\u0669\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) & 0xf)).replace(/\D/g, '');
}

function nationalMobile(value, countryCode) {
  const digits = phoneDigits(value);
  if (countryCode !== '+962') return digits;
  // Strip a domestic trunk zero or a pasted international prefix only for a complete Jordanian mobile.
  return digits.replace(/^(?:0|962|00962)(7\d{8})$/, '$1');
}

function validMobile(value, countryCode) {
  return countryCode === '+962' ? /^7\d{8}$/.test(value) : value.length >= 7 && value.length <= 12;
}

async function nextStep() {
  const steps = buildSteps();
  const key = steps[state.step];
  state.error = '';

  if (key === 'register') {
    const name = document.getElementById('reg-name')?.value.trim() || '';
    const email = document.getElementById('reg-email')?.value.trim() || '';
    const title = document.getElementById('reg-title')?.value.trim() || '';
    const mobileInput = document.getElementById('reg-mobile')?.value || '';
    const mobile = nationalMobile(mobileInput, state.country.code);

    if (!name || !email || !title || !mobile) {
      showFieldError(txt('required'));
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showFieldError(txt('invalidEmail'));
      return;
    }
    if (!validMobile(mobile, state.country.code)) {
      showFieldError(txt('invalidPhone'));
      return;
    }

    state.form = { ...state.form, name, email, title, mobile, countryCode: state.country.code };
    saveDraft();
  }

  if (key === 'review') {
    await submitRegistration('new');
    return;
  }

  if (key === 'waiting') {
    await submitRegistration('waiting-list');
    return;
  }

  if (state.step < steps.length - 1) {
    state.step += 1;
    state.countryOpen = false;
    track('step_view', { stepKey: steps[state.step] });
    render();
  }
}

function showFieldError(message) {
  const errorEl = document.getElementById('field-error');
  if (errorEl) errorEl.textContent = message;
}

async function submitRegistration(status) {
  if (state.submitting) return;
  const mobile = nationalMobile(state.form.mobile, state.country.code);
  if (!validMobile(mobile, state.country.code)) {
    state.error = txt('invalidPhone');
    render();
    return;
  }
  state.submitting = true;
  render();

  try {
    if (state.cohort?.id) {
      const [latestCourseSnap, latestRunSnap] = await Promise.all([
        getDoc(doc(db, 'courses', state.course.id)),
        getDoc(doc(db, 'cohorts', state.cohort.id))
      ]);
      if (!latestCourseSnap.exists() || latestCourseSnap.data()?.visibility !== 'open') throw new Error('registration-closed');
      if (!latestRunSnap.exists()) throw new Error('cohort-unavailable');
      const latestRun = { id: latestRunSnap.id, ...latestRunSnap.data() };
      const latestStatus = effectiveRunStatus(latestRun);
      const expectedStatus = status === 'waiting-list' ? 'full' : 'open';
      if (latestStatus !== expectedStatus || !isPublicRun(latestRun)) {
        state.cohort = latestRun;
        throw new Error('registration-closed');
      }
    }

    await addDoc(collection(db, 'registrations'), {
      name: state.form.name || '',
      phone: `${state.country.code}${mobile}`,
      countryCode: state.country.code,
      email: state.form.email || '',
      title: state.form.title || '',
      course: state.course.id,
      courseId: state.course.id,
      cohortId: state.cohort?.id || '',
      registrationStatus: status,
      paymentStatus: status === 'waiting-list' ? 'not-required' : 'waiting-payment',
      createdAt: new Date().toISOString(),
      createdAtServer: serverTimestamp(),
      visitorId: state.visitorId,
      sessionId: state.sessionId,
      ...trackingBase()
    });

    await track(status === 'waiting-list' ? 'waiting_list_joined' : 'registration_completed');
    localStorage.removeItem('xa_registration_draft');
    state.form = {};
    state.submittedStatus = status;
    state.step = buildSteps().length - 1;
    state.submitting = false;
    render();
  } catch (error) {
    state.submitting = false;
    if (error?.message === 'registration-closed' || error?.message === 'cohort-unavailable') {
      state.error = state.lang === 'ar'
        ? 'التسجيل على هذا الموعد لم يعد متاحًا. ارجع للبداية لاختيار الحالة المحدثة.'
        : 'Registration for this schedule is no longer available. Return to the start to see the updated status.';
    } else {
      state.error = state.lang === 'ar'
        ? 'تعذر إرسال الطلب الآن. تحقق من الاتصال وحاول مرة أخرى.'
        : 'Could not submit right now. Check your connection and try again.';
    }
    render();
  }
}

async function init() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('lang-en', state.lang === 'en');
  startLoader();

  const remote = loadRemoteData();
  await Promise.race([remote, new Promise((resolve) => setTimeout(resolve, 900))]);

  const applyDirectCourse = () => {
    const params = new URLSearchParams(location.search);
    const directId = params.get('course');
    if (!directId) return;
    const directCourse = state.courses.find((course) => course.id === directId && course.visibility !== 'hidden');
    if (directCourse) {
      state.course = directCourse;
      state.cohort = activeCohort(directCourse.id);
      state.step = 0;
      state.view = 'journey';
    }
  };

  applyDirectCourse();
  remote.then(() => {
    applyDirectCourse();
    renderMain();
  });

  logVisit();
  track('page_view');
}

init();
