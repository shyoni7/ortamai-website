import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, CalendarDays, CheckCircle, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import SEO from '@/components/SEO';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import CodeDemoHero from '@/components/CodeDemoHero';
import { trpc } from '@/lib/trpc';
import { trackLead } from '@/lib/analytics';
import '@/styles/courses.css';
import '@/styles/landing.css';

/**
 * Ad landing page for the Claude Code course (Google, Facebook and Instagram campaigns).
 * One audience (people with no technical background), one action (leave a name and a
 * phone), no site navigation. Hebrew only, like the ads that lead here.
 * Every fact on the page is listed in COHORT below, so a new cohort is one edit.
 */

const COHORT = {
  startDate: '10.1.2027',
  day: 'ימי ראשון',
  hours: '17:00 עד 20:45',
  area: 'תל אביב',
  seats: 'כ-20',
  price: '2,900',
  courseSlug: 'claude-code-mastery',
  courseTitle: 'לשלוט ב-Claude Code: מ-0 ל-100',
};

const CLIENTS = ['בנק לאומי', 'ההסתדרות', 'כלל ביטוח', 'המכון למנהיגות'];

/** The syllabus chapters, by session. Topics only: no promise of a specific deliverable. */
const SESSIONS = [
  'מתחילים מאפס: Claude Code על המחשב שלכם',
  'שיטת העבודה: לתכנן, לבנות, לתקן',
  'עולים לאוויר: מאתר לאפליקציה אמיתית',
  'חיבורים ואוטומציות לעסק',
  'רמת המקצוענים',
  'פרויקט גמר: מרעיון למוצר באוויר',
];

/**
 * Graduates' words. Quotes are excerpts, copied exactly as written: never reword them.
 * `lead` is the line shown large, `more` the sentences under it.
 */
const TESTIMONIALS = [
  {
    name: 'אלה שקליאר',
    role: 'סגנית מנהלת, רכזת מתמטיקה ורכזת טכנופדגוגיה בבית ספר',
    lead: 'ללא ידע קודם בתכנות, ותוך זמן קצר, למדתי להפוך רעיונות לאתרים ולכלים דיגיטליים',
    more: [
      'בזכות ההדרכה של יוני וההיכרות עם Claude Code, גיליתי עולם חדש של אפשרויות.',
      'יוני מנגיש את העולם הטכנולוגי בצורה פשוטה, ברורה ומעשית.',
    ],
  },
  {
    name: 'מעיין כהן',
    role: 'בנק לאומי',
    lead: 'התוכן היה מעניין ורלוונטי, ובכל מפגש יצאתי עם משהו חדש לעבוד איתו',
    more: [
      'מעבר לבניית אתרים עם Claude Code, למדתי לחבר את האתר למאגרי מידע שונים ולגרום למידע לעבוד.',
      'יוני זמין, קשוב ומקצועי, ויודע להנגיש גם נושאים מורכבים בצורה ברורה.',
    ],
  },
  {
    name: 'הילה',
    role: 'בנק לאומי',
    lead: 'יוני הצליח להפוך את הלמידה לחוויה מהנה, נגישה ומעשירה',
    more: [
      'העביר את החומר בצורה קלילה, כיפית ומעניינת, תוך יצירת אווירה נעימה ומעודדת למידה.',
      'מעבר למקצועיות ולידע הרב, בלט במיוחד היחס האישי והתחושה שיש תמיד למי לפנות.',
    ],
  },
];

const METHOD = [
  { title: 'עובדים בשלבים', body: 'מפרקים כל מערכת לצעדים קטנים: מתכננים, בונים חלק, בודקים שהוא עובד, וממשיכים לחלק הבא.' },
  { title: 'עובדים מסודר', body: 'שומרים גרסאות, מתעדים החלטות ויודעים בכל רגע מה נבנה ומה נשאר.' },
  { title: 'דואגים לקוד מאובטח', body: 'לומדים לבדוק את מה שה-AI כתב, ולשמור על סיסמאות, הרשאות ומידע של לקוחות.' },
];

const FAQ = [
  {
    q: 'אין לי שום רקע טכני. זה מתאים לי?',
    a: 'כן. הקורס מתחיל מאפס מוחלט: התקנה, הטרמינל והפקודות שבאמת צריך. הוא נבנה למי שלא כתב שורת קוד, ועובדים בו בעברית פשוטה מול ה-AI.',
  },
  {
    q: 'זה קורס מעשי או הרצאות?',
    a: 'מעשי. בכל מפגש עובדים על המחשב ויוצרים תוצרים חיים ועובדים, לאורך כל הקורס. בסוף כל משתתף בונה פרויקט גמר משלו.',
  },
  {
    q: 'איך עובדת ההתחייבות "לא בנית, לא שילמת"?',
    a: 'אם בסוף הקורס לא הצלחתם לבנות פרויקט עובד, מא\' ועד ת\', תקבלו החזר כספי מלא, בהתאם לתקנון ומדיניות הביטולים. קישור לתקנון מופיע בתחתית הדף.',
  },
  {
    q: 'מתי ואיפה הקורס מתקיים?',
    a: `הקורס נפתח ב-${COHORT.startDate}. 6 מפגשים, ${COHORT.day}, ${COHORT.hours}, בכיתה ב${COHORT.area}. בכיתה ${COHORT.seats} משתתפים.`,
  },
  {
    q: 'כמה זה עולה, ומה לא כלול במחיר?',
    a: `הקורס המלא עולה ${COHORT.price} ש"ח למשתתף. צריך להביא מחשב נייד, ונדרש מנוי Claude בתשלום, שנרכש בנפרד ואינו כלול במחיר.`,
  },
  {
    q: 'מה קורה אחרי שמשאירים פרטים?',
    a: 'אנחנו חוזרים אליכם בטלפון, עונים על שאלות ומסדירים את ההרשמה. אין תשלום באתר, והשארת הפרטים אינה מחייבת.',
  },
];

/** Campaign parameters from the ad link, passed on with the lead so its source is known. */
function campaignSource(): string {
  if (typeof window === 'undefined') return '';
  const q = new URLSearchParams(window.location.search);
  const parts = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
    .filter(k => q.get(k))
    .map(k => `${k}=${q.get(k)!.slice(0, 80)}`);
  if (q.get('gclid')) parts.push('google_click=yes');
  if (q.get('fbclid')) parts.push('meta_click=yes');
  return parts.join(', ');
}

function LeadForm({ id, onVisible, compact = false }: {
  id: string;
  onVisible: (visible: boolean) => void;
  /** On a phone, drop the heading: the page headline right above already says what this is. */
  compact?: boolean;
}) {
  const [form, setForm] = useState({ name: '', phone: '' });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [consent, setConsent] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const submit = trpc.courses.submitOrder.useMutation({
    onSuccess: () => {
      setDone(true);
      trackLead({ form: 'lp_claude_code', course: COHORT.courseSlug, value: 2900, currency: 'ILS' });
    },
    onError: () => setFailed(true),
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => onVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [onVisible]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submit.isPending) return;
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = 'נא להזין שם';
    if (form.phone.replace(/\D/g, '').length < 9) next.phone = 'נא להזין מספר טלפון מלא';
    if (!consent) next.consent = 'יש לאשר את מדיניות הפרטיות';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setFailed(false);
    const source = campaignSource();
    submit.mutate({
      courseSlug: COHORT.courseSlug,
      courseTitle: COHORT.courseTitle,
      type: 'booking',
      name: form.name.trim(),
      phone: form.phone.trim(),
      message: `דף נחיתה: קורס Claude Code, פתיחה ב-${COHORT.startDate}${source ? `\nמקור: ${source}` : ''}`,
      lang: 'he',
    });
  };

  return (
    <div ref={ref} className="lp-form" id={id}>
      {done ? (
        <div className="text-center py-4" role="status">
          <CheckCircle className="w-11 h-11 mx-auto" style={{ color: 'var(--h-accent-ink)' }} aria-hidden="true" />
          <h3 className="text-2xl font-bold mt-3" style={{ color: 'var(--h-ink)' }}>הפרטים התקבלו</h3>
          <p className="mt-2 leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
            נחזור אליכם בטלפון בהקדם, עם כל הפרטים על הקורס.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4" aria-label="השארת פרטים לקורס Claude Code">
          <div className={compact ? 'hidden md:block' : undefined}>
            <h2 className="text-xl md:text-2xl font-bold leading-snug" style={{ color: 'var(--h-ink)' }}>
              רוצים מקום בקורס הקרוב?
            </h2>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
              משאירים שם וטלפון, ואנחנו חוזרים אליכם עם כל הפרטים.
            </p>
          </div>
          <div>
            <label htmlFor={`${id}-name`} className="crs-label">שם</label>
            <input id={`${id}-name`} type="text" autoComplete="name" className="crs-field" value={form.name}
              aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined}
              onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: undefined })); }} />
            {errors.name && <p id={`${id}-name-err`} className="crs-error">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor={`${id}-phone`} className="crs-label">טלפון</label>
            <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="crs-field text-end"
              value={form.phone} placeholder="050-000-0000"
              aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${id}-phone-err` : undefined}
              onChange={e => { setForm(p => ({ ...p, phone: e.target.value })); setErrors(p => ({ ...p, phone: undefined })); }} />
            {errors.phone && <p id={`${id}-phone-err`} className="crs-error">{errors.phone}</p>}
          </div>
          <div>
            <div className="lp-consent">
              <input id={`${id}-consent`} type="checkbox" checked={consent}
                aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
                onChange={e => { setConsent(e.target.checked); setErrors(p => ({ ...p, consent: undefined })); }} />
              <label htmlFor={`${id}-consent`}>
                אני מאשר/ת את <a href="/privacy" target="_blank" rel="noopener">מדיניות הפרטיות</a> ומסכים/ה שהמידע שאני מספק/ת יישמר בהתאם לדרישות החוק
              </label>
            </div>
            {errors.consent && <p id={`${id}-consent-err`} className="crs-error">{errors.consent}</p>}
          </div>
          <button type="submit" className="h-btn h-btn-accent crs-btn-block" aria-busy={submit.isPending}>
            {submit.isPending ? 'שולח...' : 'שריינו לי מקום'}
            {!submit.isPending && <ArrowLeft className="w-4 h-4" aria-hidden="true" />}
          </button>
          {failed && (
            <p className="crs-error" role="alert">
              השליחה לא הצליחה. נסו שוב, או התקשרו אלינו: <a href="tel:+972523381822" dir="ltr" className="underline">052-338-1822</a>
            </p>
          )}
        </form>
      )}
    </div>
  );
}

export default function LandingClaudeCode() {
  // The phone's bottom button hides while either form is on screen.
  const [formsVisible, setFormsVisible] = useState({ top: true, bottom: false });
  const showBar = !formsVisible.top && !formsVisible.bottom;

  const facts = [
    { icon: CalendarDays, value: COHORT.startDate, label: 'פתיחת הקורס' },
    { icon: Clock, value: COHORT.day, label: COHORT.hours },
    { icon: MapPin, value: COHORT.area, label: '6 מפגשים בכיתה' },
    { icon: Users, value: `${COHORT.seats} משתתפים`, label: 'בכיתה' },
  ];

  return (
    <div className="site-v2 lp min-h-screen overflow-x-hidden" dir="rtl">
      <SEO
        title="קורס קלוד קוד: בונים מוצר אמיתי, בלי לכתוב שורת קוד אחת"
        description={`קורס קלוד קוד (Claude Code) מעשי למי שלא כתב שורת קוד. נפתח ב-${COHORT.startDate}, 6 מפגשים בכיתה ב${COHORT.area}. לא בנית, לא שילמת.`}
        canonical="/lp/claude-code"
        ogImage="/images/og/claude-code.jpg"
        noIndex
      />
      <a href="#main-content" className="skip-link">דלג לתוכן הראשי</a>

      <header className="lp-top">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
          <img src="/images/brand/ortam-logo.png" alt="ORTAM AI" className="h-7 md:h-8 w-auto" />
          <a href="#lead" className="h-btn h-btn-dark lp-top-btn">לשריון מקום</a>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section aria-labelledby="lp-title" className="lp-hero">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-8 md:py-16 grid gap-6 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center text-start">
            <div>
              <p className="h-rise lp-eyebrow">
                קורס Claude Code · נפתח ב-{COHORT.startDate}
              </p>
              <h1 id="lp-title" className="h-rise lp-h1 mt-4 text-white font-extrabold">
                בונים מוצר אמיתי עם קלוד קוד!
                <span className="lp-h1-sub">בלי לכתוב שורת קוד אחת.</span>
              </h1>
              <p className="h-rise h-rise-2 mt-4 text-xl md:text-2xl leading-snug" style={{ color: 'var(--h-on-dark)' }}>
                6 מפגשים מעשיים פרונטליים.
              </p>
              {/* The commitment, in one short line: beside the headline on wide screens, under the form otherwise. */}
              <p className="h-rise h-rise-3 lp-guarantee-chip lp-chip-wide mt-6">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span><strong>לא בנית, לא שילמת.</strong> החזר כספי מלא, <a href="/terms#guarantee" target="_blank" rel="noopener" className="lp-terms">בהתאם לתקנון</a>.</span>
              </p>
            </div>
            <div id="lead" className="lp-anchor">
              <LeadForm id="lead-top" compact onVisible={v => setFormsVisible(p => ({ ...p, top: v }))} />
            </div>
            <p className="lp-guarantee-chip lp-chip-narrow">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span><strong>לא בנית, לא שילמת.</strong> החזר כספי מלא, <a href="/terms#guarantee" target="_blank" rel="noopener" className="lp-terms">בהתאם לתקנון</a>.</span>
            </p>
          </div>
        </section>

        {/* Course details: out of the hero, for whoever wants more. */}
        <section aria-label="פרטי הקורס" className="lp-facts-band">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-5 md:py-6">
            <dl className="lp-facts">
              {facts.map(f => (
                <div key={f.label} className="lp-fact">
                  <f.icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col-reverse">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Who teaches */}
        <section aria-labelledby="lp-teacher" className="py-12 md:py-16" style={{ background: 'var(--h-ground)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 lg:gap-12 md:grid-cols-[18rem_minmax(0,1fr)] lg:grid-cols-[22rem_minmax(0,1fr)] md:items-center text-start">
            <img src="/images/team/yonatan.webp" alt="יהונתן השלי, המנהל האקדמי והמרצה הראשי של הקורס" width="800" height="1000"
              loading="lazy" className="lp-teacher-photo" />
            <div>
              <p className="text-sm md:text-base font-semibold" style={{ color: 'var(--h-accent-ink)' }}>מי מלמד אתכם</p>
              <h2 id="lp-teacher" className="mt-2 text-3xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--h-ink)' }}>
                יהונתן השלי
              </h2>
              <p className="mt-1 text-lg font-semibold" style={{ color: 'var(--h-ink-2)' }}>המנהל האקדמי של הקורס והמרצה הראשי</p>
              <dl className="lp-teacher-facts mt-6">
                <div><dd>15 שנה</dd><dt>בניהול חברות טכנולוגיה</dt></div>
                <div><dd>3 שנים</dd><dt>כמרצה ל-AI</dt></div>
              </dl>
              <p className="mt-6 text-lg leading-relaxed max-w-[58ch]" style={{ color: 'var(--h-ink-2)' }}>
                יהונתן ניהל והוביל, כמרצה וכמנהל אקדמי, את כל הקורסים שלנו בכלל ביטוח, בבנק לאומי, במכון למנהיגות ובהסתדרות.
              </p>
              <p className="mt-3 text-lg leading-relaxed max-w-[58ch]" style={{ color: 'var(--h-ink-2)' }}>
                לצידו צוות מרצים מנוסה, שמרצה ועובד עם המוסדות המוכרים בשוק.
              </p>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section aria-labelledby="lp-proof" className="py-12 md:py-16" style={{ background: 'var(--h-paper)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 lg:gap-12 lg:grid-cols-2 lg:items-center text-start">
            <div>
              <h2 id="lp-proof" className="text-2xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--h-ink)' }}>
                מאחורינו שלוש שנות ניסיון בקורסי AI
              </h2>
              <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
                קורסי קלוד קוד, הכשרות עובדים, קורסי AI בסיסיים ועוד. מעל ל-13 מחזורים מוצלחים.
              </p>
              <p className="mt-3 text-lg leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
                בנינו את קורס מטמיע מערכות AI הרשמי של משרד העבודה.
              </p>
              <p className="mt-6 text-sm font-semibold" style={{ color: 'var(--h-ink-2)' }}>מעבירים קורסים ל:</p>
              <ul className="lp-clients mt-2">
                {CLIENTS.map(c => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <img src="/images/home/ai-hero-projector.webp" alt="כיתת לימוד: משתתפים יושבים מול מסך עם מחשבים ניידים" loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-[16px]" />
          </div>
        </section>

        {/* Graduates */}
        <section aria-labelledby="lp-voices" className="lp-voices py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-start">
            <h2 id="lp-voices" className="text-sm md:text-base font-semibold" style={{ color: 'var(--h-accent-ink)' }}>
              בוגרים מספרים
            </h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map(t => (
                <figure key={t.name} className="lp-voice">
                  <blockquote>
                    <p className="lp-voice-lead">"{t.lead}"</p>
                    {t.more.map(m => <p key={m} className="lp-voice-more">{m}</p>)}
                  </blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section aria-labelledby="lp-problem" className="py-12 md:py-16" style={{ background: 'var(--h-ground)' }}>
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-start">
            <h2 id="lp-problem" className="text-2xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--h-ink)' }}>
              יש לכם רעיון, ואין לכם מתכנת
            </h2>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
              דף נחיתה למוצר חדש. מערכת קטנה שתחליף את האקסל. אוטומציה ששולחת הצעות מחיר לבד. עד היום כל אחד מאלה חיכה לתקציב פיתוח או למתכנת פנוי.
            </p>
            <p className="mt-4 text-lg leading-relaxed" style={{ color: 'var(--h-ink-2)' }}>
              עם Claude Code מתארים בעברית מה רוצים לבנות, וה-AI כותב את הקוד. בקורס לומדים לנהל את העבודה הזו שלב אחרי שלב, עד מערכת שעובדת באמת.
            </p>
          </div>
        </section>

        {/* Demo */}
        <section aria-labelledby="lp-demo" className="lp-demo syl-hero has-demo" style={{ background: 'var(--h-dark)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-12 md:pt-16 text-start">
            <h2 id="lp-demo" className="text-white text-2xl md:text-4xl font-bold leading-tight">
              שיטת ORTAM AI לבניית מערכות
            </h2>
            <ul className="lp-method mt-7">
              {METHOD.map(m => (
                <li key={m.title}>
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="syl-hero-media is-demo">
            <CodeDemoHero lang="he" captions={[
              'עובדים בשלבים',
              'עובדים מסודר',
              'דואגים לקוד מאובטח',
            ]} />
          </div>
        </section>

        {/* What you build */}
        <section aria-labelledby="lp-build" className="py-12 md:py-16" style={{ background: 'var(--h-paper)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 text-start">
            <h2 id="lp-build" className="text-2xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--h-ink)' }}>
              מה לומדים בכל מפגש
            </h2>
            <p className="mt-4 text-lg leading-relaxed max-w-[60ch]" style={{ color: 'var(--h-ink-2)' }}>
              בכל מפגש עובדים עבודה מעשית, ויוצרים תוצרים חיים ועובדים לאורך כל הקורס.
            </p>
            <ol className="lp-sessions mt-8">
              {SESSIONS.map((s, i) => (
                <li key={s} className="lp-session">
                  <span className="syl-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--h-ink-2)' }}>מפגש {i + 1}</p>
                    <p className="mt-1 text-lg font-bold leading-snug" style={{ color: 'var(--h-ink)' }}>{s}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Guarantee */}
        <section aria-labelledby="lp-guarantee" style={{ background: 'var(--h-dark)' }}>
          <div className="mx-auto max-w-3xl px-5 sm:px-8 py-12 md:py-16 text-center">
            <ShieldCheck className="w-12 h-12 mx-auto" style={{ color: 'var(--h-accent)' }} aria-hidden="true" />
            <h2 id="lp-guarantee" className="mt-4 text-white font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>
              לא בנית, לא שילמת
            </h2>
            <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--h-on-dark)' }}>
              אנחנו מתחייבים לתוצאה. אם בסוף הקורס לא הצלחתם לבנות פרויקט עובד, מא' ועד ת', תקבלו החזר כספי מלא.
            </p>
            <p className="mt-3 text-base" style={{ color: 'var(--h-on-dark)' }}>
              ההחזר <a href="/terms#guarantee" target="_blank" rel="noopener" className="lp-terms">בהתאם לתקנון ומדיניות הביטולים</a>.
            </p>
            <a href="#lead-bottom" className="h-btn h-btn-accent mt-8">
              לשריון מקום בקורס
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Fit + what you need */}
        <section className="py-12 md:py-16" style={{ background: 'var(--h-ground)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-10 md:grid-cols-2 text-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: 'var(--h-ink)' }}>למי הקורס מתאים</h2>
              <ul className="lp-checks">
                {[
                  'אנשי שיווק, תפעול ומוצר שרוצים להפוך רעיונות למוצרים עובדים',
                  'מי שלא כתב שורת קוד: מתחילים מאפס מוחלט',
                  'בעלי עסקים ויזמים שרוצים לבנות כלים בעצמם',
                ].map(x => (
                  <li key={x}><CheckCircle className="w-[18px] h-[18px] mt-[6px] shrink-0" aria-hidden="true" /><span>{x}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: 'var(--h-ink)' }}>מה צריך להביא</h2>
              <ul className="lp-checks">
                {[
                  'מחשב נייד אישי',
                  'מנוי Claude בתשלום. המנוי נרכש בנפרד ואינו כלול במחיר הקורס',
                  'אין צורך בניסיון קודם בתכנות',
                ].map(x => (
                  <li key={x}><CheckCircle className="w-[18px] h-[18px] mt-[6px] shrink-0" aria-hidden="true" /><span>{x}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="lp-faq" className="py-12 md:py-16" style={{ background: 'var(--h-paper)' }}>
          <div className="mx-auto max-w-3xl px-5 sm:px-8 text-start">
            <h2 id="lp-faq" className="text-2xl md:text-4xl font-bold mb-6" style={{ color: 'var(--h-ink)' }}>שאלות לפני שנרשמים</h2>
            <div className="faq-list">
              {FAQ.map((f, i) => (
                <details key={f.q} className="faq-item" open={i === 0}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final offer */}
        <section aria-labelledby="lp-final" style={{ background: 'var(--h-dark)' }}>
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 md:py-16 grid gap-8 lg:gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center text-start">
            <div>
              <h2 id="lp-final" className="text-white text-3xl md:text-5xl font-extrabold leading-tight">
                הקורס נפתח ב-{COHORT.startDate}
              </h2>
              <p className="mt-5 text-lg md:text-xl leading-relaxed" style={{ color: 'var(--h-on-dark)' }}>
                {COHORT.seats} מקומות בכיתה. {COHORT.day}, {COHORT.hours}, ב{COHORT.area}.
              </p>
              <p className="mt-6 text-white font-extrabold tabular-nums" style={{ fontFamily: 'Rubik, Heebo, sans-serif', fontSize: '2.4rem', lineHeight: 1 }}>
                ₪{COHORT.price}
                <span className="ms-3 text-base font-medium" style={{ color: 'var(--h-on-dark)', fontFamily: 'Heebo, sans-serif' }}>
                  לקורס המלא · 6 מפגשים, 30 שעות אקדמיות
                </span>
              </p>
              <p className="lp-guarantee-chip mt-6">
                <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span><strong>לא בנית, לא שילמת.</strong> החזר כספי מלא אם לא יצאתם עם פרויקט עובד, <a href="/terms#guarantee" target="_blank" rel="noopener" className="lp-terms">בהתאם לתקנון ומדיניות הביטולים</a>.</span>
              </p>
            </div>
            <LeadForm id="lead-bottom" onVisible={v => setFormsVisible(p => ({ ...p, bottom: v }))} />
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <p>© {new Date().getFullYear()} ORTAM AI · <a href="tel:+972523381822" dir="ltr">052-338-1822</a></p>
          <div className="flex gap-5">
            <Link href="/terms">תקנון ומדיניות ביטולים</Link>
            <Link href="/privacy">מדיניות פרטיות</Link>
            <Link href="/accessibility">הצהרת נגישות</Link>
          </div>
        </div>
      </footer>

      <a href="#lead-bottom" className={`lp-bar${showBar ? ' is-on' : ''}`} tabIndex={showBar ? 0 : -1} aria-hidden={!showBar}>
        <span>נפתח ב-{COHORT.startDate}</span>
        <span className="h-btn h-btn-accent">לשריון מקום</span>
      </a>
      <AccessibilityWidget side="left" />
    </div>
  );
}
