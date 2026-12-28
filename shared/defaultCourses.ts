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
      "6 מפגשים פרונטליים\nבונים פרויקט אמיתי שעולה לאוויר\nליווי בקבוצת תמיכה גם אחרי הקורס",
    highlightsEn:
      "6 in-person sessions\nBuild a real project that goes live\nSupport group access after the course",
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

  // Courses from the ORTAM AI training catalog (PDF); price on request.
  {
    slug: "ai-advanced",
    section: "courses",
    title: "קורס AI מתקדם",
    titleEn: "Advanced AI Course",
    subtitle: "30 שעות. משימוש בסיסי לשליטה מתקדמת ב-AI",
    subtitleEn: "30 hours. From basic use to advanced command of AI",
    description:
      "קורס המשך שלוקח את המשתתפים משימוש בסיסי לשליטה מתקדמת: אוטומציות, סוכני AI ובניית תהליכי עבודה חכמים.",
    descriptionEn:
      "A follow-up course that takes participants from basic use to advanced command: automations, AI agents and building smart workflows.",
    highlights:
      "הנדסת פרומפטים מתקדמת\nאוטומציות וסוכני AI עם n8n ו-Make\nפרויקט מסכם: תהליך עבודה אוטומטי",
    highlightsEn:
      "Advanced prompt engineering\nAutomations and AI agents with n8n and Make\nCapstone: an automated workflow",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "30 שעות",
    badgeEn: "30 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 7,
    visible: true,
  },
  {
    slug: "soc-analyst",
    section: "courses",
    title: "קורס SOC Analyst בסייבר",
    titleEn: "SOC Analyst Cyber Course",
    subtitle: "120 שעות. מיסודות המחשוב ועד תגובה לאירועי סייבר",
    subtitleEn: "120 hours. From computing foundations to cyber incident response",
    description:
      "מסלול מקיף ומעשי שמכשיר אנליסטים למרכזי SOC: מיסודות המחשוב והרשתות ועד ניטור, חקירה ותגובה לאירועי סייבר.",
    descriptionEn:
      "A comprehensive, hands-on track that trains analysts for SOC centers: from computing and networking foundations to monitoring, investigation and cyber incident response.",
    highlights:
      "עבודה עם מערכות SIEM ועם Wireshark\nחקירת אירועים: זיהוי, תיעדוף ותגובה\nסימולציות אירועים ומבחן מסכם",
    highlightsEn:
      "Working with SIEM systems and Wireshark\nIncident investigation: detection, triage and response\nIncident simulations and a final exam",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "120 שעות",
    badgeEn: "120 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 8,
    visible: true,
  },
  {
    slug: "digital-forensics",
    section: "courses",
    title: "קורס Digital Forensics: זיהוי פלילי דיגיטלי",
    titleEn: "Digital Forensics Course",
    subtitle: "40 שעות. מהזירה הדיגיטלית ועד דוח הממצאים",
    subtitleEn: "40 hours. From the digital scene to the findings report",
    description:
      "הכשרה מעשית בזיהוי פלילי דיגיטלי: איסוף ראיות, שחזור פעילות ותחקור מערכות לאחר אירוע סייבר, מהזירה הדיגיטלית ועד דוח הממצאים.",
    descriptionEn:
      "Hands-on training in digital forensics: collecting evidence, reconstructing activity and investigating systems after a cyber incident, from the digital scene to the findings report.",
    highlights:
      "איסוף ושימור ראיות\nחקירת דיסקים, זיכרון ורשת\nדוח ממצאים וחקירה מלאה במעבדה",
    highlightsEn:
      "Evidence collection and preservation\nDisk, memory and network investigation\nA findings report and a full lab investigation",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "40 שעות",
    badgeEn: "40 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 9,
    visible: true,
  },
  {
    slug: "threat-hunting",
    section: "courses",
    title: "קורס Threat Hunting לאנשי סייבר",
    titleEn: "Threat Hunting Course for Cyber Professionals",
    subtitle: "40 שעות. מהגנה תגובתית לציד איומים יזום",
    subtitleEn: "40 hours. From reactive defence to proactive threat hunting",
    description:
      "הכשרה מתקדמת בציד איומים: פיתוח היפותזות, חיפוש יזום של תוקפים ברשת הארגונית וזיהוי פעילות עוינת לפני שהיא מתפוצצת.",
    descriptionEn:
      "Advanced training in threat hunting: developing hypotheses, proactively searching for attackers in the organization's network and spotting hostile activity before it blows up.",
    highlights:
      "מודיעין איומים ו-MITRE ATT&CK\nבניית היפותזות ציד\nתרחישי ציד במעבדה ופרויקט מסכם",
    highlightsEn:
      "Threat intelligence and MITRE ATT&CK\nBuilding hunt hypotheses\nLab hunt scenarios and a capstone",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "40 שעות",
    badgeEn: "40 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 10,
    visible: true,
  },
  {
    slug: "geo-ai-search",
    section: "courses",
    title: "קורס GEO: קידום אתרים במנועי הבינה המלאכותית",
    titleEn: "GEO Course: Optimizing Websites for AI Engines",
    subtitle: "80 שעות. להופיע בתשובות של ChatGPT, Claude, Gemini ו-Perplexity",
    subtitleEn: "80 hours. Show up in the answers of ChatGPT, Claude, Gemini and Perplexity",
    description:
      "העולם עובר מחיפוש בגוגל לשאילתות במנועי AI. הקורס מלמד איך לגרום לעסק שלך להופיע בתשובות של ChatGPT, Claude, Gemini ו-Perplexity.",
    descriptionEn:
      "The world is moving from Google search to queries in AI engines. The course teaches how to get your business to appear in the answers of ChatGPT, Claude, Gemini and Perplexity.",
    highlights:
      "איך מנועי AI בוחרים מקורות\nתוכן, Schema וסמכות דיגיטלית\nפרויקט מעשי על אתר אמיתי",
    highlightsEn:
      "How AI engines choose sources\nContent, Schema and digital authority\nA hands-on project on a real website",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "80 שעות",
    badgeEn: "80 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 11,
    visible: true,
  },
  {
    slug: "ai-hr-workers-committees",
    section: "courses",
    title: "קורס AI ייעודי למשאבי אנוש ולוועדי עובדים",
    titleEn: "AI Course for HR and Workers' Committees",
    subtitle: "20 שעות. מגיוס ועד תקשורת פנים ארגונית",
    subtitleEn: "20 hours. From recruitment to internal communication",
    description:
      "הכשרה ממוקדת שמראה איך AI חוסך שעות עבודה בתהליכי HR וניהול ועד: מגיוס ועד תקשורת פנים ארגונית.",
    descriptionEn:
      "Focused training that shows how AI saves working hours in HR and committee management: from recruitment to internal communication.",
    highlights:
      "גיוס חכם ותקשורת פנים ארגונית\nניתוח סקרי עובדים ומשוב\nארגז כלים אישי לתפקיד",
    highlightsEn:
      "Smart recruitment and internal communication\nAnalyzing employee surveys and feedback\nA personal toolbox for the role",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "20 שעות",
    badgeEn: "20 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 12,
    visible: true,
  },
  {
    slug: "copilot-adoption",
    section: "courses",
    title: "הטמעת Copilot לעובדים: הדרכה, ייעוץ ועבודה נכונה",
    titleEn: "Copilot Adoption for Employees: Training, Consulting and Working Right",
    subtitle: "40 שעות הטמעה ועוד 20 שעות ליווי צמוד",
    subtitleEn: "40 hours of adoption training plus 20 hours of close support",
    description:
      "תוכנית הטמעה מלאה של Microsoft Copilot בארגון: 40 שעות הדרכה מעשית לעובדים ולמנהלים, ובנוסף 20 שעות ליווי צמוד להטמעה בשטח, בניית תרחישי שימוש ופתרון חסמים בזמן אמת.",
    descriptionEn:
      "A full Microsoft Copilot adoption program for the organization: 40 hours of hands-on training for employees and managers, plus 20 hours of close support for adoption in the field, building use cases and removing blockers in real time.",
    highlights:
      "Copilot ב-Word, PowerPoint, Excel, Outlook ו-Teams\nתרחישי שימוש לפי מחלקות ותפקידים\n20 שעות ליווי צמוד להטמעה",
    highlightsEn:
      "Copilot in Word, PowerPoint, Excel, Outlook and Teams\nUse cases by department and role\n20 hours of close adoption support",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "40 + 20 שעות",
    badgeEn: "40 + 20 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 13,
    visible: true,
  },
  {
    slug: "financial-education-adults",
    section: "courses",
    title: "קורס חינוך פיננסי למבוגרים",
    titleEn: "Financial Education Course for Adults",
    subtitle: "30 שעות. ניהול כלכלת המשפחה בשילוב כלי AI",
    subtitleEn: "30 hours. Managing family finances with AI tools",
    description:
      "קורס מעשי לניהול כלכלת המשפחה וקבלת החלטות פיננסיות נבונות, בשילוב כלי AI שהופכים את הניהול הפיננסי לפשוט ונגיש.",
    descriptionEn:
      "A practical course on managing family finances and making sound financial decisions, with AI tools that make financial management simple and accessible.",
    highlights:
      "תקציב משפחתי שעובד באמת\nפנסיה, ביטוחים והתנהלות מול הבנק\nכלי AI לניהול פיננסי",
    highlightsEn:
      "A family budget that really works\nPension, insurance and dealing with the bank\nAI tools for financial management",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "30 שעות",
    badgeEn: "30 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 14,
    visible: true,
  },
  {
    slug: "financial-education-youth",
    section: "courses",
    title: "קורס חינוך פיננסי בעולמות ה-AI לבני נוער",
    titleEn: "Financial Education in the AI World for Teens",
    subtitle: "60 שעות. מתקציב אישי ועד יזמות ראשונה",
    subtitleEn: "60 hours. From a personal budget to a first venture",
    description:
      "תוכנית חווייתית שמלמדת בני נוער לנהל כסף בחוכמה בעזרת כלי AI: מתקציב אישי ועד יזמות ראשונה. התוכנית מבוססת על תפיסת החינוך הפיננסי בעידן הבינה המלאכותית.",
    descriptionEn:
      "An experiential program that teaches teens to manage money wisely with AI tools: from a personal budget to a first venture. The program is based on the approach of financial education in the age of artificial intelligence.",
    highlights:
      "תקציב אישי, חיסכון וצרכנות נבונה\nכלי AI לניהול כסף\nיזמות צעירה וסימולציות מעשיות",
    highlightsEn:
      "Personal budget, saving and smart consumerism\nAI tools for managing money\nYoung entrepreneurship and hands-on simulations",
    price: 0,
    originalPrice: null,
    priceUnit: "course",
    badge: "60 שעות",
    badgeEn: "60 hours",
    audience: null,
    audienceEn: null,
    sortOrder: 15,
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
      "אורך מפגש: שעה (60 דקות)\nשיעור פרטי מותאם לפרויקט שלך\nעובדים על הקוד שלך בזמן אמת\nיוצאים עם תוכנית עבודה ברורה",
    highlightsEn:
      "Session duration: 60 minutes\nA private lesson built around your project\nWe work on your code in real time\nLeave with a clear work plan",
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
      "אורך מפגש: שעה (60 דקות)\nשיעור פרטי בקצב שלך\nבלי רקע טכני, מתחילים מאפס\nתרגול על משימות מהיום-יום שלך",
    highlightsEn:
      "Session duration: 60 minutes\nA private lesson at your own pace\nNo technical background, starting from zero\nPractice on your own everyday tasks",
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
