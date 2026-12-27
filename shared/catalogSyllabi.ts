/**
 * Syllabi for the courses taken from the ORTAM AI training catalog (PDF).
 * The catalog lists study topics and total hours only, so these use the
 * "topic" unit: no per-unit hours, practice lines, outcomes or requirements.
 */
import type { CourseSyllabus } from "./courseSyllabi";

const FORMAT = {
  he: "פרונטלי, היברידי או מקוון, בהתאמה לצורכי הארגון",
  en: "In person, hybrid or online, adapted to the organization",
};

export const CATALOG_SYLLABI: CourseSyllabus[] = [
  {
    slug: "ai-advanced",
    unit: "topic",
    sessionCount: 7,
    hoursPerSession: 0,
    totalHours: 30,
    format: FORMAT,
    intro: {
      he: "קורס המשך שלוקח את המשתתפים משימוש בסיסי לשליטה מתקדמת: אוטומציות, סוכני AI ובניית תהליכי עבודה חכמים.",
      en: "A follow-up course that takes participants from basic use to advanced command: automations, AI agents and building smart workflows.",
    },
    audience: {
      he: ["בוגרי קורס בסיסי או משתמשים מנוסים שרוצים להפוך את ה-AI למנוע עבודה אמיתי"],
      en: ["Graduates of a basic course or experienced users who want to turn AI into a real work engine"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "הנדסת פרומפטים מתקדמת", en: "Advanced prompt engineering" },
        topics: {
          he: ["שרשראות חשיבה", "תבניות", "פרסונות"],
          en: ["Chains of thought", "Templates", "Personas"],
        },
      },
      {
        title: { he: "עבודה עם מודלים מרובים", en: "Working with multiple models" },
        topics: {
          he: ["התאמת הכלי הנכון למשימה"],
          en: ["Matching the right tool to the task"],
        },
      },
      {
        title: { he: "מחקר עמוק", en: "Deep research" },
        topics: {
          he: ["Deep Research", "ניתוח נתונים", "עיבוד קבצים"],
          en: ["Deep Research", "Data analysis", "File processing"],
        },
      },
      {
        title: { he: "AI ליצירת תוכן עסקי", en: "AI for business content" },
        topics: {
          he: ["מצגות", "דוחות", "מוצרים מקצועיים"],
          en: ["Presentations", "Reports", "Professional deliverables"],
        },
      },
      {
        title: { he: "בניית GPTs ופרויקטים מותאמים אישית", en: "Building GPTs and custom projects" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "מבוא לאוטומציות ולסוכני AI", en: "Introduction to automations and AI agents" },
        topics: {
          he: ["n8n", "Make", "חיבור בין מערכות"],
          en: ["n8n", "Make", "Connecting systems"],
        },
      },
      {
        title: { he: "פרויקט מסכם", en: "Capstone project" },
        topics: {
          he: ["בניית תהליך עבודה אוטומטי מקצה לקצה"],
          en: ["Building an automated workflow end to end"],
        },
      },
    ],
  },
  {
    slug: "soc-analyst",
    unit: "topic",
    sessionCount: 8,
    hoursPerSession: 0,
    totalHours: 120,
    format: FORMAT,
    intro: {
      he: "מסלול מקיף ומעשי שמכשיר אנליסטים למרכזי SOC: מיסודות המחשוב והרשתות ועד ניטור, חקירה ותגובה לאירועי סייבר.",
      en: "A comprehensive, hands-on track that trains analysts for SOC centers: from computing and networking foundations to monitoring, investigation and cyber incident response.",
    },
    audience: {
      he: ["מסלול הכשרה מלא למתחילים בדרך לתפקיד אנליסט במרכז ניטור ובקרה (SOC)"],
      en: ["A full training track for beginners on the way to an analyst role in a security operations center (SOC)"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "יסודות המחשוב ומערכות הפעלה", en: "Computing foundations and operating systems" },
        topics: {
          he: ["Windows", "Linux"],
          en: ["Windows", "Linux"],
        },
      },
      {
        title: { he: "רשתות תקשורת", en: "Networking" },
        topics: {
          he: ["פרוטוקולים", "מודל OSI", "ניתוח תעבורה"],
          en: ["Protocols", "The OSI model", "Traffic analysis"],
        },
      },
      {
        title: { he: "יסודות אבטחת מידע", en: "Information security foundations" },
        topics: {
          he: ["איומים", "וקטורי תקיפה", "מודלים כמו MITRE ATT&CK"],
          en: ["Threats", "Attack vectors", "Models such as MITRE ATT&CK"],
        },
      },
      {
        title: { he: "עבודה עם מערכות SIEM", en: "Working with SIEM systems" },
        topics: {
          he: ["ניטור", "חוקים", "התראות"],
          en: ["Monitoring", "Rules", "Alerts"],
        },
      },
      {
        title: { he: "ניתוח תעבורת רשת", en: "Network traffic analysis" },
        topics: {
          he: ["Wireshark", "כלי חקירה"],
          en: ["Wireshark", "Investigation tools"],
        },
      },
      {
        title: { he: "חקירת אירועים", en: "Incident investigation" },
        topics: {
          he: ["זיהוי", "תיעדוף", "הסלמה", "תגובה"],
          en: ["Detection", "Triage", "Escalation", "Response"],
        },
      },
      {
        title: { he: "שילוב כלי AI בעבודת האנליסט", en: "AI tools in the analyst's work" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "תרגול ומבחן מסכם", en: "Practice and final exam" },
        topics: {
          he: ["תרגולים מעשיים", "סימולציות אירועים", "מבחן מסכם"],
          en: ["Hands-on exercises", "Incident simulations", "Final exam"],
        },
      },
    ],
  },
  {
    slug: "digital-forensics",
    unit: "topic",
    sessionCount: 8,
    hoursPerSession: 0,
    totalHours: 40,
    format: FORMAT,
    intro: {
      he: "הכשרה מעשית בזיהוי פלילי דיגיטלי: איסוף ראיות, שחזור פעילות ותחקור מערכות לאחר אירוע סייבר, מהזירה הדיגיטלית ועד דוח הממצאים.",
      en: "Hands-on training in digital forensics: collecting evidence, reconstructing activity and investigating systems after a cyber incident, from the digital scene to the findings report.",
    },
    audience: {
      he: ["אנליסטים, אנשי אבטחת מידע וחוקרי אירועים שרוצים להתמחות בחקירה פורנזית דיגיטלית"],
      en: ["Analysts, security professionals and incident investigators who want to specialize in digital forensic investigation"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "יסודות הפורנזיקה הדיגיטלית", en: "Digital forensics foundations" },
        topics: {
          he: ["עקרונות", "מתודולוגיה", "היבטים משפטיים"],
          en: ["Principles", "Methodology", "Legal aspects"],
        },
      },
      {
        title: { he: "איסוף ושימור ראיות", en: "Evidence collection and preservation" },
        topics: {
          he: ["שרשרת משמורת", "העתקים פורנזיים", "שלמות ראיות"],
          en: ["Chain of custody", "Forensic images", "Evidence integrity"],
        },
      },
      {
        title: { he: "חקירת דיסקים ומערכות קבצים", en: "Disk and file system investigation" },
        topics: {
          he: ["שחזור קבצים מחוקים", "ניתוח ארטיפקטים"],
          en: ["Recovering deleted files", "Artifact analysis"],
        },
      },
      {
        title: { he: "ארטיפקטים של Windows", en: "Windows artifacts" },
        topics: {
          he: ["רישום המערכת", "יומני אירועים", "עקבות משתמש"],
          en: ["The registry", "Event logs", "User traces"],
        },
      },
      {
        title: { he: "חקירת זיכרון (Memory Forensics)", en: "Memory forensics" },
        topics: {
          he: ["תהליכים", "חיבורים", "נוזקות בזיכרון"],
          en: ["Processes", "Connections", "Malware in memory"],
        },
      },
      {
        title: { he: "פורנזיקת רשת", en: "Network forensics" },
        topics: {
          he: ["ניתוח תעבורה", "לוגים", "שחזור תקשורת עוינת"],
          en: ["Traffic analysis", "Logs", "Reconstructing hostile communication"],
        },
      },
      {
        title: { he: "שימוש בכלי AI להאצת חקירות פורנזיות", en: "Using AI tools to speed up forensic investigations" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "דוח ממצאים ותרגול מסכם", en: "Findings report and final practice" },
        topics: {
          he: ["כתיבת דוח ממצאים מקצועי", "תרגול חקירה מלאה בסביבת מעבדה"],
          en: ["Writing a professional findings report", "A full investigation exercise in a lab environment"],
        },
      },
    ],
  },
  {
    slug: "threat-hunting",
    unit: "topic",
    sessionCount: 7,
    hoursPerSession: 0,
    totalHours: 40,
    format: FORMAT,
    intro: {
      he: "הכשרה מתקדמת בציד איומים: פיתוח היפותזות, חיפוש יזום של תוקפים ברשת הארגונית וזיהוי פעילות עוינת לפני שהיא מתפוצצת.",
      en: "Advanced training in threat hunting: developing hypotheses, proactively searching for attackers in the organization's network and spotting hostile activity before it blows up.",
    },
    audience: {
      he: ["אנליסטים ואנשי אבטחת מידע פעילים שרוצים לעבור מהגנה תגובתית לציד איומים יזום"],
      en: ["Working analysts and security professionals who want to move from reactive defence to proactive threat hunting"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "עקרונות ה-Threat Hunting", en: "Threat hunting principles" },
        topics: {
          he: ["מגישה תגובתית לגישה יזומה"],
          en: ["From a reactive approach to a proactive one"],
        },
      },
      {
        title: { he: "מודיעין איומים (Threat Intelligence)", en: "Threat intelligence" },
        topics: {
          he: ["שימוש ב-IOC", "שימוש ב-TTP"],
          en: ["Using IOCs", "Using TTPs"],
        },
      },
      {
        title: { he: "מסגרת MITRE ATT&CK ככלי עבודה לצייד", en: "The MITRE ATT&CK framework as a hunter's tool" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "בניית היפותזות ציד וניהול מחזור חקירה", en: "Building hunt hypotheses and running the investigation cycle" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "ניתוח לאיתור חריגות", en: "Analysis to find anomalies" },
        topics: {
          he: ["לוגים", "זיכרון", "תעבורת רשת"],
          en: ["Logs", "Memory", "Network traffic"],
        },
      },
      {
        title: { he: "תרחישי ציד מעשיים בסביבת מעבדה", en: "Hands-on hunt scenarios in a lab environment" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "פרויקט מסכם", en: "Capstone project" },
        topics: {
          he: ["מבצע ציד מלא, עד דיווח הממצאים"],
          en: ["A full hunt operation, through to reporting the findings"],
        },
      },
    ],
  },
  {
    slug: "geo-ai-search",
    unit: "topic",
    sessionCount: 8,
    hoursPerSession: 0,
    totalHours: 80,
    format: FORMAT,
    intro: {
      he: "העולם עובר מחיפוש בגוגל לשאילתות במנועי AI. הקורס מלמד איך לגרום לעסק שלך להופיע בתשובות של ChatGPT, Claude, Gemini ו-Perplexity.",
      en: "The world is moving from Google search to queries in AI engines. The course teaches how to get your business to appear in the answers of ChatGPT, Claude, Gemini and Perplexity.",
    },
    audience: {
      he: ["אנשי שיווק דיגיטלי, בעלי אתרים ויועצי SEO שרוצים להוביל בעידן החיפוש החדש"],
      en: ["Digital marketers, website owners and SEO consultants who want to lead in the new search era"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "מהפכת החיפוש", en: "The search revolution" },
        topics: {
          he: ["מ-SEO קלאסי ל-GEO (Generative Engine Optimization)"],
          en: ["From classic SEO to GEO (Generative Engine Optimization)"],
        },
      },
      {
        title: { he: "איך מנועי AI בוחרים מקורות ומרכיבים תשובות", en: "How AI engines choose sources and compose answers" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "בניית תוכן שמודלים אוהבים לצטט", en: "Building content that models like to cite" },
        topics: {
          he: ["מבנה", "סמכות", "בהירות"],
          en: ["Structure", "Authority", "Clarity"],
        },
      },
      {
        title: { he: "נתונים מובנים, Schema וסימון טכני לעידן ה-AI", en: "Structured data, Schema and technical markup for the AI era" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "בניית סמכות דיגיטלית", en: "Building digital authority" },
        topics: {
          he: ["אזכורים", "מקורות", "נוכחות רוחבית"],
          en: ["Mentions", "Sources", "Presence across channels"],
        },
      },
      {
        title: { he: "אסטרטגיית תוכן משולבת", en: "A combined content strategy" },
        topics: {
          he: ["SEO ו-GEO ביחד"],
          en: ["SEO and GEO together"],
        },
      },
      {
        title: { he: "מדידה ומעקב", en: "Measurement and tracking" },
        topics: {
          he: ["איך יודעים שמופיעים בתשובות AI"],
          en: ["How to know you appear in AI answers"],
        },
      },
      {
        title: { he: "פרויקט מעשי", en: "Hands-on project" },
        topics: {
          he: ["אופטימיזציית אתר אמיתי למנועי AI"],
          en: ["Optimizing a real website for AI engines"],
        },
      },
    ],
  },
  {
    slug: "ai-hr-workers-committees",
    unit: "topic",
    sessionCount: 7,
    hoursPerSession: 0,
    totalHours: 20,
    format: FORMAT,
    intro: {
      he: "הכשרה ממוקדת שמראה איך AI חוסך שעות עבודה בתהליכי HR וניהול ועד: מגיוס ועד תקשורת פנים ארגונית.",
      en: "Focused training that shows how AI saves working hours in HR and committee management: from recruitment to internal communication.",
    },
    audience: {
      he: ["מנהלות ומנהלי משאבי אנוש, חברי ועדים ורכזי רווחה בארגונים"],
      en: ["HR managers, committee members and welfare coordinators in organizations"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "מבוא ל-AI בעולם משאבי האנוש", en: "Introduction to AI in human resources" },
        topics: {
          he: ["הזדמנויות", "גבולות"],
          en: ["Opportunities", "Limits"],
        },
      },
      {
        title: { he: "גיוס חכם", en: "Smart recruitment" },
        topics: {
          he: ["ניסוח משרות", "סינון קורות חיים", "הכנת ראיונות"],
          en: ["Writing job posts", "Screening CVs", "Preparing interviews"],
        },
      },
      {
        title: { he: "תקשורת פנים ארגונית", en: "Internal communication" },
        topics: {
          he: ["הודעות", "נהלים", "מצגות בעזרת AI"],
          en: ["Announcements", "Procedures", "Presentations with AI"],
        },
      },
      {
        title: { he: "ניהול רווחה ואירועים", en: "Welfare and events management" },
        topics: {
          he: ["תכנון", "הזמנות", "תוכן שיווקי פנימי"],
          en: ["Planning", "Invitations", "Internal marketing content"],
        },
      },
      {
        title: { he: "ניתוח סקרי עובדים ומשוב בעזרת AI", en: "Analyzing employee surveys and feedback with AI" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "פרטיות, אתיקה ושימוש אחראי במידע עובדים", en: "Privacy, ethics and responsible use of employee data" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "סדנה מעשית", en: "Hands-on workshop" },
        topics: {
          he: ["בניית ארגז כלים אישי לתפקיד"],
          en: ["Building a personal toolbox for the role"],
        },
      },
    ],
  },
  {
    slug: "copilot-adoption",
    unit: "topic",
    sessionCount: 8,
    hoursPerSession: 0,
    totalHours: 60,
    format: FORMAT,
    intro: {
      he: "תוכנית הטמעה מלאה של Microsoft Copilot בארגון: 40 שעות הדרכה מעשית לעובדים ולמנהלים, ובנוסף 20 שעות ליווי צמוד להטמעה בשטח, בניית תרחישי שימוש ופתרון חסמים בזמן אמת.",
      en: "A full Microsoft Copilot adoption program for the organization: 40 hours of hands-on training for employees and managers, plus 20 hours of close support for adoption in the field, building use cases and removing blockers in real time.",
    },
    audience: {
      he: ["ארגונים המטמיעים Microsoft Copilot ורוצים שהעובדים באמת ישתמשו בו נכון ביום יום"],
      en: ["Organizations adopting Microsoft Copilot that want employees to really use it well day to day"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "מבוא ל-Copilot בסביבת Microsoft 365", en: "Introduction to Copilot in Microsoft 365" },
        topics: {
          he: ["מה הוא יודע לעשות", "איפה הוא פוגש את העובד"],
          en: ["What it can do", "Where it meets the employee"],
        },
      },
      {
        title: { he: "ניסוח בקשות אפקטיבי", en: "Writing effective requests" },
        topics: {
          he: ["התאמת עקרונות הפרומפט לסביבת Copilot"],
          en: ["Adapting prompt principles to Copilot"],
        },
      },
      {
        title: { he: "עבודה נכונה ב-Word וב-PowerPoint", en: "Working right in Word and PowerPoint" },
        topics: {
          he: ["כתיבת מסמכים", "סיכומים", "מצגות"],
          en: ["Writing documents", "Summaries", "Presentations"],
        },
      },
      {
        title: { he: "Copilot ב-Excel", en: "Copilot in Excel" },
        topics: {
          he: ["ניתוח נתונים", "נוסחאות", "תובנות עסקיות"],
          en: ["Data analysis", "Formulas", "Business insights"],
        },
      },
      {
        title: { he: "Outlook ו-Teams", en: "Outlook and Teams" },
        topics: {
          he: ["ניהול מיילים", "סיכומי פגישות", "מעקב משימות"],
          en: ["Managing email", "Meeting summaries", "Task tracking"],
        },
      },
      {
        title: { he: "אבטחת מידע וגבולות שימוש", en: "Information security and usage limits" },
        topics: {
          he: ["מדיניות ארגונית", "עבודה בטוחה עם מידע רגיש"],
          en: ["Organizational policy", "Working safely with sensitive information"],
        },
      },
      {
        title: { he: "בניית תרחישי שימוש לפי מחלקות ותפקידים", en: "Building use cases by department and role" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "ליווי צמוד להטמעה", en: "Close adoption support" },
        topics: {
          he: ["מפגשי עומק", "פתרון חסמים", "הטמעה בתהליכי העבודה בפועל"],
          en: ["Deep-dive sessions", "Removing blockers", "Adoption in actual work processes"],
        },
      },
    ],
  },
  {
    slug: "financial-education-adults",
    unit: "topic",
    sessionCount: 7,
    hoursPerSession: 0,
    totalHours: 30,
    format: FORMAT,
    intro: {
      he: "קורס מעשי לניהול כלכלת המשפחה וקבלת החלטות פיננסיות נבונות, בשילוב כלי AI שהופכים את הניהול הפיננסי לפשוט ונגיש.",
      en: "A practical course on managing family finances and making sound financial decisions, with AI tools that make financial management simple and accessible.",
    },
    audience: {
      he: ["עובדים, הורים וכל מי שרוצה לקחת שליטה על הכסף שלו בעזרת ידע וכלים חכמים"],
      en: ["Employees, parents and anyone who wants to take control of their money with knowledge and smart tools"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "תמונת מצב פיננסית", en: "A financial snapshot" },
        topics: {
          he: ["תזרים", "נכסים", "התחייבויות"],
          en: ["Cash flow", "Assets", "Liabilities"],
        },
      },
      {
        title: { he: "בניית תקציב משפחתי שעובד באמת", en: "Building a family budget that really works" },
        topics: {
          he: [],
          en: [],
        },
      },
      {
        title: { he: "התנהלות מול הבנק", en: "Dealing with the bank" },
        topics: {
          he: ["עמלות", "הלוואות", "משכנתא"],
          en: ["Fees", "Loans", "Mortgage"],
        },
      },
      {
        title: { he: "פנסיה, קרנות השתלמות וביטוחים", en: "Pension, study funds and insurance" },
        topics: {
          he: ["מה חשוב לדעת"],
          en: ["What is important to know"],
        },
      },
      {
        title: { he: "יסודות ההשקעות", en: "Investment foundations" },
        topics: {
          he: ["שוק ההון", "פיזור סיכונים", "טווחי זמן"],
          en: ["The capital market", "Risk diversification", "Time horizons"],
        },
      },
      {
        title: { he: "כלי AI לניהול פיננסי", en: "AI tools for financial management" },
        topics: {
          he: ["מעקב", "ניתוח", "מחקר"],
          en: ["Tracking", "Analysis", "Research"],
        },
      },
      {
        title: { he: "תכנון פיננסי לטווח ארוך והצבת יעדים", en: "Long-term financial planning and goal setting" },
        topics: {
          he: [],
          en: [],
        },
      },
    ],
  },
  {
    slug: "financial-education-youth",
    unit: "topic",
    sessionCount: 8,
    hoursPerSession: 0,
    totalHours: 60,
    format: FORMAT,
    intro: {
      he: "תוכנית חווייתית שמלמדת בני נוער לנהל כסף בחוכמה בעזרת כלי AI: מתקציב אישי ועד יזמות ראשונה. התוכנית מבוססת על תפיסת החינוך הפיננסי בעידן הבינה המלאכותית.",
      en: "An experiential program that teaches teens to manage money wisely with AI tools: from a personal budget to a first venture. The program is based on the approach of financial education in the age of artificial intelligence.",
    },
    audience: {
      he: ["בני נוער בגילאי חטיבה ותיכון, כולל התאמות ייחודיות למסגרות חינוך מיוחד"],
      en: ["Middle and high school teens, including dedicated adaptations for special education settings"],
    },
    outcomes: { he: [], en: [] },
    requirements: { he: [], en: [] },
    sessions: [
      {
        title: { he: "הכסף שלי", en: "My money" },
        topics: {
          he: ["הכנסות", "הוצאות", "בניית תקציב אישי"],
          en: ["Income", "Expenses", "Building a personal budget"],
        },
      },
      {
        title: { he: "עולם הבנקאות", en: "The world of banking" },
        topics: {
          he: ["חשבון", "כרטיסים", "בנקאות דיגיטלית"],
          en: ["Account", "Cards", "Digital banking"],
        },
      },
      {
        title: { he: "חיסכון וריבית דריבית", en: "Saving and compound interest" },
        topics: {
          he: ["איך כסף מייצר כסף"],
          en: ["How money makes money"],
        },
      },
      {
        title: { he: "צרכנות נבונה", en: "Smart consumerism" },
        topics: {
          he: ["השוואת מחירים", "פרסום", "החלטות קנייה"],
          en: ["Comparing prices", "Advertising", "Buying decisions"],
        },
      },
      {
        title: { he: "מבוא להשקעות", en: "Introduction to investing" },
        topics: {
          he: ["מניות", "סיכון ותשואה בגובה העיניים"],
          en: ["Stocks", "Risk and return, explained at eye level"],
        },
      },
      {
        title: { he: "כלי AI לניהול כסף", en: "AI tools for managing money" },
        topics: {
          he: ["מעקב הוצאות", "מחקר", "השוואות"],
          en: ["Expense tracking", "Research", "Comparisons"],
        },
      },
      {
        title: { he: "יזמות צעירה", en: "Young entrepreneurship" },
        topics: {
          he: ["מרעיון לפרויקט עסקי ראשון"],
          en: ["From an idea to a first business project"],
        },
      },
      {
        title: { he: "סימולציות מעשיות ומשחקי ניהול כספי", en: "Hands-on simulations and money management games" },
        topics: {
          he: [],
          en: [],
        },
      },
    ],
  },
];
