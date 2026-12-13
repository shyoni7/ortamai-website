/**
 * Built-in course catalog — the source of truth until the admin edits courses
 * in the DB, and the fallback whenever the DB is unreachable or empty.
 * Prices are whole shekels. The admin panel can seed these rows into the DB
 * and edit everything from there.
 */

export type CourseSection = "courses" | "lessons" | "subsidized";
export type PriceUnit = "course" | "lesson";

export interface CatalogCourse {
  slug: string;
  section: CourseSection;
  title: string;
  titleEn: string | null;
  subtitle: string | null;
  subtitleEn: string | null;
  description: string | null;
  descriptionEn: string | null;
  /** Newline-separated "what you get" bullets rendered on the card. */
  highlights: string | null;
  highlightsEn: string | null;
  /** Whole shekels; 0 means the price is given on request ("contact for details"). */
  price: number;
  originalPrice: number | null;
  priceUnit: PriceUnit;
  badge: string | null;
  badgeEn: string | null;
  audience: string | null;
  audienceEn: string | null;
  sortOrder: number;
  visible: boolean;
}

export const DEFAULT_COURSES: CatalogCourse[] = [
  // ─── Section 1: main courses ───
  {
    slug: "claude-code-mastery",
    section: "courses",
    title: "לשלוט ב-Claude Code: מ-0 ל-100",
    titleEn: "Mastering Claude Code: 0 to 100",
    subtitle: "6 מפגשים, 30 שעות. מאפס מוחלט לבניית מוצרים אמיתיים",
    subtitleEn: "6 sessions, 30 hours. From absolute zero to building real products",
    description:
      "קורס קלוד קוד מלא: המסלול לשליטה ב-Claude Code, הכלי שמאפשר לכל אחד לבנות אפליקציות, אתרים ואוטומציות בעזרת AI. שישה מפגשים מעשיים, מהתקנה ראשונה ועד פרויקט אמיתי שעולה לאוויר.",
    descriptionEn:
      "The complete path to mastering Claude Code — the tool that lets anyone build apps, websites and automations with AI. Six hands-on sessions, from first install to a real project going live.",
    highlights:
      "6 מפגשים חיים + הקלטות\nבונים פרויקט אמיתי שעולה לאוויר\nליווי בקבוצת תמיכה גם אחרי הקורס",
    highlightsEn:
      "6 live sessions + recordings\nBuild a real project that goes live\nSupport group access after the course",
    price: 2900,
    originalPrice: null,
    priceUnit: "course",
    badge: "6 מפגשים",
    badgeEn: "6 sessions",
    audience: null,
    audienceEn: null,
    sortOrder: 1,
    visible: true,
  },
  {
    slug: "ai-filmmaker-studio",
    section: "courses",
    title: "AI STUDIO - קורס ליוצרי סרטים ומדיה",
    titleEn: "AI STUDIO - A Course for Film and Media Creators",
    subtitle: "6 מפגשים, 30 שעות. מתסריט ופרומפט לסרט מוגמר",
    subtitleEn: "6 sessions, 30 hours. From script and prompt to a finished film",
    description:
      "סטודיו AI מקצועי משלכם: הפקת סרטונים, תמונות וסאונד עם כלי ה-AI המתקדמים בעולם. מהרעיון והתסריט ועד סרט גמור שאפשר לפרסם.",
    descriptionEn:
      "Your own professional AI studio: producing videos, images and sound with the world's leading AI tools. From idea and script to a finished, publishable film.",
    highlights:
      "אווטארים, ליפ סינק וסרטוני עלילה\nמתסריט לפרומפטים מדויקים\nיוצאים עם סרט גמר ותיק עבודות ראשון",
    highlightsEn:
      "Avatars, lip sync and narrative films\nFrom script to precise prompts\nLeave with a capstone film and a first portfolio",
    price: 2900,
    originalPrice: null,
    priceUnit: "course",
    badge: "6 מפגשים",
    badgeEn: "6 sessions",
    audience: null,
    audienceEn: null,
    sortOrder: 2,
    visible: true,
  },
  {
    slug: "fde-ai-implementers",
    section: "courses",
    title: "קורס FDE - מטמיעי AI בארגונים",
    titleEn: "FDE Course - AI Implementers for Organizations",
    subtitle: "106 שעות. מבעיה עסקית לפתרון AI שעובד בארגון",
    subtitleEn: "106 hours. From a business problem to an AI solution that works",
    description:
      "הכשרה מעשית לתפקיד Forward Deployed Engineer: הטמעת AI בארגון מקצה לקצה. אפיון, פיתוח עם AI, סוכני AI ואוטומציות, פיתוח מאובטח והכשרת עובדים.",
    descriptionEn:
      "Hands-on training for the Forward Deployed Engineer role: implementing AI in an organization end to end. Scoping, building with AI, AI agents and automations, secure development and employee training.",
    highlights:
      "מאפיון ועד פתרון AI שעובד בארגון\nסוכני AI, אוטומציות ופיתוח מאובטח\nפרויקט גמר על מקרה שימוש אמיתי",
    highlightsEn:
      "From scoping to an AI solution running in the organization\nAI agents, automations and secure development\nA capstone on a real use case",
    price: 8900,
    originalPrice: null,
    priceUnit: "course",
    badge: "106 שעות",
    badgeEn: "106 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 3,
    visible: true,
  },
  {
    slug: "ai-beginners",
    section: "courses",
    title: "מה AI יכול לעשות בשבילך?",
    titleEn: "What Can AI Do for You?",
    subtitle: "כניסה קלה לעולם ה-AI — למתחילים, בלי רקע טכני",
    subtitleEn: "An easy entry into the world of AI — for beginners, no technical background",
    description:
      "הקורס שהופך אתכם ממשתמשים סקרנים למי שעובדים עם AI ביום-יום: כתיבת פרומפטים, כלים מעשיים לעבודה ולעסק, ותרגול על משימות אמיתיות שלכם.",
    descriptionEn:
      "The course that turns curious users into everyday AI practitioners: prompt writing, practical tools for work and business, and hands-on practice on your own real tasks.",
    highlights:
      "בלי רקע טכני — מתחילים מאפס\nהכלים שחוסכים לכם שעות כל שבוע\nתרגול על המשימות האמיתיות שלכם",
    highlightsEn:
      "No technical background needed\nThe tools that save you hours every week\nPractice on your own real tasks",
    price: 1500,
    originalPrice: null,
    priceUnit: "course",
    badge: "למתחילים",
    badgeEn: "Beginners",
    audience: null,
    audienceEn: null,
    sortOrder: 4,
    visible: true,
  },

  {
    slug: "ai-agents-automation",
    section: "courses",
    title: "סוכני AI ואוטומציות לעסקים",
    titleEn: "AI Agents & Automation for Business",
    subtitle: "סוכנים שעובדים בשבילכם, וכל הכלים של העסק בזרימה אחת",
    subtitleEn: "Agents that work for you, with all your business tools in one flow",
    description:
      "בונים סוכני AI שעונים ללקוחות, מתאמים ומעדכנים, ומחברים את הכלים של העסק לאוטומציות שחוסכות עבודה ידנית.",
    descriptionEn:
      "Build AI agents that answer customers, schedule and update, and connect your business tools into automations that cut manual work.",
    highlights:
      "בניית סוכני AI לשירות ולתיאום\nאוטומציות שמחברות את הכלים של העסק\nעבודה על תהליכים מהעסק שלכם",
    highlightsEn:
      "Build AI agents for service and scheduling\nAutomations that connect your business tools\nWork on processes from your own business",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "לבעלי עסקים",
    badgeEn: "For business owners",
    audience: null,
    audienceEn: null,
    sortOrder: 5,
    visible: true,
  },
  {
    slug: "cyber-ai-security",
    section: "courses",
    title: "סייבר AI לאנשי אבטחת מידע",
    titleEn: "Cyber AI for Security Professionals",
    subtitle: "ניטור, זיהוי וניתוח איומים בעידן ה-AI",
    subtitleEn: "Monitoring, detection and threat analysis in the AI era",
    description:
      "מכירים את הכלים שהתוקפים משתמשים בהם ועובדים איתם בצד המגן: ניטור, זיהוי איומים וניתוח אירועי אבטחה בסביבה מבוססת AI.",
    descriptionEn:
      "Know the tools attackers use and put them to work on defence: monitoring, threat detection and security incident analysis in an AI-driven environment.",
    highlights:
      "ניטור וזיהוי איומים\nניתוח אירועי אבטחה\nכלי AI בצד התוקף ובצד המגן",
    highlightsEn:
      "Monitoring and threat detection\nSecurity incident analysis\nAI tools on the attack and defence side",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "לאנשי אבטחת מידע",
    badgeEn: "For security teams",
    audience: null,
    audienceEn: null,
    sortOrder: 6,
    visible: true,
  },

  // ─── Section 2: group & private lessons, pay per session ───
  {
    slug: "build-website-ai",
    section: "lessons",
    title: "בונים אתר עם AI",
    titleEn: "Building a Website with AI",
    subtitle: "לבנות כמו מומחה — מרעיון לאתר חי",
    subtitleEn: "Build like an expert — from idea to a live website",
    description:
      "שיעור קבוצתי מעשי: מתחילים מרעיון ומסיימים עם אתר אמיתי באוויר, בעזרת כלי AI — בלי מעצב ובלי מתכנת.",
    descriptionEn:
      "A hands-on group lesson: start with an idea and finish with a real website live on the internet, using AI tools — no designer, no developer.",
    highlights:
      "מפגש אחד — אתר חי באוויר\nבלי מעצב ובלי מתכנת\nמתאים גם למי שלא כתב שורת קוד",
    highlightsEn:
      "One session — a live website\nNo designer, no developer\nSuitable even if you've never written code",
    price: 450,
    originalPrice: null,
    priceUnit: "lesson",
    badge: "קבוצתי",
    badgeEn: "Group",
    audience: null,
    audienceEn: null,
    sortOrder: 1,
    visible: true,
  },
  {
    slug: "claude-code-one-on-one",
    section: "lessons",
    title: "Claude Code אחד-על-אחד — מפצחים את השיטה",
    titleEn: "Claude Code 1-on-1 — Cracking the Method",
    subtitle: "ליווי אישי, מותאם בדיוק לפרויקט שלך",
    subtitleEn: "Personal guidance, tailored exactly to your project",
    description:
      "שיעור פרטי אחד-על-אחד עם מומחה Claude Code: עובדים על הפרויקט שלכם, מפצחים את השיטה, ויוצאים עם התקדמות אמיתית ותוכנית עבודה.",
    descriptionEn:
      "A private 1-on-1 lesson with a Claude Code expert: we work on your project, crack the method, and you leave with real progress and a work plan.",
    highlights:
      "שיעור פרטי מותאם לפרויקט שלך\nעובדים על הקוד שלך בזמן אמת\nיוצאים עם תוכנית עבודה ברורה",
    highlightsEn:
      "A private lesson built around your project\nWe work on your code in real time\nLeave with a clear work plan",
    price: 550,
    originalPrice: null,
    priceUnit: "lesson",
    badge: "1 על 1",
    badgeEn: "1-on-1",
    audience: null,
    audienceEn: null,
    sortOrder: 2,
    visible: true,
  },
  {
    slug: "create-together-media",
    section: "lessons",
    title: "בוא ניצור ביחד",
    titleEn: "Let's Create Together",
    subtitle: "שיעורי יצירת מדיה ב-AI — וידאו, תמונה וסאונד",
    subtitleEn: "AI media creation lessons — video, image and sound",
    description:
      "שיעור קבוצתי של יצירה: מפיקים ביחד סרטונים, תמונות ומוזיקה עם כלי AI. מגיעים עם רעיון — יוצאים עם תוצר מוכן.",
    descriptionEn:
      "A group creation lesson: together we produce videos, images and music with AI tools. Come with an idea — leave with a finished piece.",
    highlights:
      "יוצרים ביחד בזמן השיעור\nוידאו, תמונה ומוזיקה\nמגיעים עם רעיון — יוצאים עם תוצר",
    highlightsEn:
      "We create together during the lesson\nVideo, image and music\nCome with an idea, leave with a finished piece",
    price: 450,
    originalPrice: null,
    priceUnit: "lesson",
    badge: "קבוצתי",
    badgeEn: "Group",
    audience: null,
    audienceEn: null,
    sortOrder: 3,
    visible: true,
  },

  {
    slug: "intro-ai-one-on-one",
    section: "lessons",
    title: "היכרות עם עולם ה-AI",
    titleEn: "Getting to Know AI",
    subtitle: "שיעור אישי למי שרוצה להתחיל, בקצב שלך",
    subtitleEn: "A personal lesson for getting started, at your own pace",
    description:
      "שיעור פרטי אחד-על-אחד להיכרות עם עולם ה-AI: מכירים את הכלים המרכזיים, לומדים לכתוב בקשות טובות, ומתרגלים על משימות מהיום-יום שלכם. בלי רקע טכני.",
    descriptionEn:
      "A private 1-on-1 lesson introducing the world of AI: get to know the main tools, learn to write good prompts, and practice on your own everyday tasks. No technical background needed.",
    highlights:
      "שיעור פרטי בקצב שלך\nבלי רקע טכני, מתחילים מאפס\nתרגול על משימות מהיום-יום שלך",
    highlightsEn:
      "A private lesson at your own pace\nNo technical background, starting from zero\nPractice on your own everyday tasks",
    price: 550,
    originalPrice: null,
    priceUnit: "lesson",
    badge: "1 על 1",
    badgeEn: "1-on-1",
    audience: null,
    audienceEn: null,
    sortOrder: 4,
    visible: true,
  },

  // ─── Section 3: subsidized community tracks (eligibility check, not booking) ───
  {
    slug: "subsidized-business-reservists",
    section: "subsidized",
    title: "AI לבעלי עסקים — מסלול מילואימניקים",
    titleEn: "AI for Business Owners — Reservists Track",
    subtitle: "קורס ה-AI המלא לבעלי עסקים, בסבסוד מלא של ORTAM AI",
    subtitleEn: "The full AI course for business owners, fully subsidized by ORTAM AI",
    description:
      "קורס AI לבעלי עסקים במחיר מסובסד למשרתי מילואים: כלים מעשיים לייעול העסק, שיווק, תוכן ואוטומציה — כהוקרה על השירות.",
    descriptionEn:
      "An AI course for business owners at a subsidized price for reserve soldiers: practical tools for streamlining the business, marketing, content and automation — in appreciation of your service.",
    highlights:
      "הקורס המלא במחיר מסובסד\nכלים לייעול העסק, שיווק ואוטומציה\nבדיקת זכאות פשוטה בטלפון",
    highlightsEn:
      "The full course at a subsidized price\nTools for efficiency, marketing and automation\nSimple eligibility check by phone",
    price: 750,
    originalPrice: null,
    priceUnit: "course",
    badge: "מסובסד",
    badgeEn: "Subsidized",
    audience: "מילואימניקים בעלי עסקים",
    audienceEn: "Reservists who own a business",
    sortOrder: 1,
    visible: true,
  },
  {
    slug: "subsidized-single-mothers",
    section: "subsidized",
    title: "AI למתחילים — מסלול לנשים חד-הוריות",
    titleEn: "AI for Beginners — Single Mothers Track",
    subtitle: "כל הקורס במחיר סמלי, בסבסוד מלא של ORTAM AI",
    subtitleEn: "The full course at a symbolic price, fully subsidized by ORTAM AI",
    description:
      "קורס AI למתחילים במסלול מסובסד לנשים חד-הוריות: כניסה בטוחה לעולם ה-AI, כלים לעבודה ולפרנסה, וליווי צמוד לאורך כל הדרך.",
    descriptionEn:
      "A beginners' AI course on a subsidized track for single mothers: a safe entry into the world of AI, tools for work and income, and close guidance all the way.",
    highlights:
      "כל הקורס במחיר סמלי\nכלים לעבודה ולפרנסה\nליווי צמוד לאורך כל הדרך",
    highlightsEn:
      "The entire course at a symbolic price\nTools for work and income\nClose guidance all the way",
    price: 750,
    originalPrice: null,
    priceUnit: "course",
    badge: "מסובסד",
    badgeEn: "Subsidized",
    audience: "נשים חד-הוריות",
    audienceEn: "Single mothers",
    sortOrder: 2,
    visible: true,
  },
  {
    slug: "subsidized-discharged-soldiers",
    section: "subsidized",
    title: "בניית סוכני AI — מסלול חיילים משוחררים",
    titleEn: "Building AI Agents — Discharged Soldiers Track",
    subtitle: "הקורס המבוקש במחיר סמלי, בסבסוד מלא של ORTAM AI",
    subtitleEn: "Our most in-demand course at a symbolic price, fully subsidized by ORTAM AI",
    description:
      "קורס בניית סוכני AI במסלול מסובסד לחיילים משוחררים: המקצוע החם של עולם ה-AI, מהיסודות ועד בניית סוכנים עובדים — פתיחת דלת לקריירה.",
    descriptionEn:
      "An AI-agent-building course on a subsidized track for discharged soldiers: the hottest profession in AI, from the basics to working agents — a door-opener to a career.",
    highlights:
      "המקצוע החם של עולם ה-AI\nמהיסודות ועד סוכנים עובדים\nפתיחת דלת לקריירה בהייטק",
    highlightsEn:
      "The hottest profession in AI\nFrom fundamentals to working agents\nA door-opener to a tech career",
    price: 750,
    originalPrice: null,
    priceUnit: "course",
    badge: "מסובסד",
    badgeEn: "Subsidized",
    audience: "חיילים משוחררים",
    audienceEn: "Discharged soldiers",
    sortOrder: 3,
    visible: true,
  },
];
