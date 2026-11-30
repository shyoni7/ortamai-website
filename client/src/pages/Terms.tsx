import SEO from '@/components/SEO';

/**
 * Registration terms and cancellation policy for ORTAM AI's open courses.
 * The landing page's money-back commitment links to section 6 (#guarantee).
 *
 * The statutory parts follow the Consumer Protection Law, 5741-1981 (sections 14c, 14e)
 * and the Consumer Protection (Cancellation of Transaction) Regulations, 5771-2010
 * (regulations 2(3), 4, 5 and schedule item 9). The refund scale after a course opens
 * follows published terms of external-studies units of Israeli universities and colleges.
 * This is a draft written without a lawyer: have one review it before relying on it.
 */

const UPDATED = '30.11.2026';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="terms-section">
      <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
      <div className="space-y-3 mt-3">{children}</div>
    </section>
  );
}

export default function Terms() {
  return (
    <>
      <SEO
        title="תקנון הרשמה ומדיניות ביטולים"
        description="תקנון ההרשמה ומדיניות הביטולים של קורסי ORTAM AI: ביטול הרשמה, החזר שכר לימוד, ביטול קורס ותנאי ההתחייבות להחזר כספי."
        canonical="/terms"
      />
      <div dir="rtl" className="min-h-screen">
        <section style={{ background: 'var(--h-dark)' }}>
          <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 md:py-24">
            <h1 className="h-rise font-extrabold text-white leading-[1.05]" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
              תקנון הרשמה ומדיניות ביטולים
            </h1>
            <p className="mt-4" style={{ color: 'var(--h-on-dark)' }}>עודכן: {UPDATED}</p>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="legal-card space-y-8">
              <Section id="general" title="1. כללי">
                <p>
                  תקנון זה חל על הרשמה לקורסים הפתוחים לקהל של ORTAM AI (להלן: "ORTAM AI" או "אנחנו"), רח' אילת 26, תל אביב-יפו.
                  ההרשמה לקורס מהווה הסכמה לתקנון.
                </p>
                <p>התקנון מנוסח בלשון רבים מטעמי נוחות, ופונה לכל המגדרים.</p>
                <p>
                  הכשרות לארגונים מתנהלות לפי הצעת המחיר שנחתמה עם הארגון. במקרה של סתירה בין הצעת המחיר לתקנון, הצעת המחיר קובעת.
                </p>
                <p>
                  אין בתקנון כדי לגרוע מזכויות שמעניק חוק הגנת הצרכן, התשמ"א-1981, והתקנות שהותקנו מכוחו. במקרה של סתירה, הוראות החוק קובעות.
                </p>
              </Section>

              <Section id="registration" title="2. הרשמה ותשלום">
                <p>ההרשמה נעשית מול נציג ORTAM AI, לאחר השארת פרטים באתר או פנייה ישירה. אין תשלום באתר.</p>
                <p>המקום בקורס מובטח רק לאחר הסדרת התשלום. מחיר הקורס הוא המחיר שנמסר בעת ההרשמה.</p>
                <p>
                  מנויים לכלי AI ולשירותי צד שלישי הנדרשים בקורס (למשל מנוי Claude) נרכשים בנפרד על ידי המשתתף, אינם כלולים במחיר הקורס,
                  ואינם מוחזרים על ידינו.
                </p>
              </Section>

              <Section id="opening" title="3. פתיחת קורס ושינויים">
                <p>פתיחת קורס מותנית במספר מינימלי של נרשמים.</p>
                <p>
                  אם קורס לא ייפתח או יבוטל על ידינו, הנרשמים יקבלו הודעה ויוחזר להם מלוא הסכום ששילמו. אפשר לבחור, במקום החזר, לעבור למחזור אחר.
                </p>
                <p>
                  אנחנו רשאים לערוך שינויים בתוכנית הלימודים, לרבות בתכנים, במרצים, במיקום ובמועדי המפגשים, בשל אילוצים. נודיע על שינוי כזה מראש ככל האפשר.
                  אם מועד הפתיחה נדחה והמועד החדש אינו מתאים למשתתף, יוחזר לו מלוא הסכום ששילם.
                </p>
              </Section>

              <Section id="cancellation" title="4. ביטול הרשמה על ידי המשתתף">
                <p>
                  <strong>איך מבטלים.</strong> הודעת ביטול נמסרת בכתב, בדוא"ל לכתובת{' '}
                  <a href="mailto:info@ortamai.com" dir="ltr" className="underline">info@ortamai.com</a> או בהודעת WhatsApp למספר{' '}
                  <a href="https://wa.me/972523381822" dir="ltr" className="underline">052-338-1822</a>. אפשר להודיע גם בטלפון, ואנחנו נאשר את הביטול בכתב.
                  המועד הקובע הוא מועד קבלת ההודעה אצלנו. היעדרות ממפגשים אינה הודעת ביטול.
                </p>
                <p>
                  <strong>ביטול לפי חוק הגנת הצרכן.</strong> אפשר לבטל את ההרשמה בתוך 14 ימים מיום ההרשמה, ובלבד שהביטול נעשה לפחות שני ימים, שאינם ימי מנוחה,
                  לפני מועד פתיחת הקורס. בביטול כזה יוחזר מלוא הסכום ששולם, בניכוי דמי ביטול בשיעור 5% ממחיר הקורס או 100 ש"ח, לפי הנמוך מביניהם.
                </p>
                <p><strong>ביטול בכל מקרה אחר.</strong> ההחזר נקבע לפי מועד קבלת הודעת הביטול:</p>
                <div className="overflow-x-auto">
                  <table className="terms-table">
                    <thead>
                      <tr><th>מועד הודעת הביטול</th><th>ההחזר</th></tr>
                    </thead>
                    <tbody>
                      <tr><td>עד 14 ימים לפני פתיחת הקורס</td><td>החזר מלא</td></tr>
                      <tr><td>פחות מ-14 ימים לפני הפתיחה, ועד המפגש הראשון</td><td>90% ממחיר הקורס</td></tr>
                      <tr><td>אחרי המפגש הראשון ולפני המפגש השני</td><td>80% ממחיר הקורס</td></tr>
                      <tr><td>אחרי המפגש השני ולפני המפגש השלישי</td><td>60% ממחיר הקורס</td></tr>
                      <tr><td>אחרי המפגש השלישי ואילך</td><td>אין החזר</td></tr>
                    </tbody>
                  </table>
                </div>
                <p>ההחזר מחושב מתוך הסכום ששולם בפועל. מי ששילם חלק ממחיר הקורס ישלים, לפי הצורך, את ההפרש עד לסכום שאינו מוחזר.</p>
                <p>
                  <strong>מקרים מיוחדים.</strong> במקרה של שירות מילואים, מחלה, לידה, אבל או נסיבות אישיות חריגות אחרות, אפשר לפנות אלינו בבקשה להחזר חלקי
                  או למעבר למחזור אחר, גם אם הטבלה אינה מזכה בהחזר. כל בקשה תיבחן לגופה ותיענה בכתב.
                </p>
                <p>
                  זכויות ביטול מורחבות שמעניק החוק לאזרח ותיק, לאדם עם מוגבלות ולעולה חדש יחולו בהתאם להוראות החוק.
                </p>
              </Section>

              <Section id="refunds" title="5. מועד ואופן ההחזר">
                <p>
                  בביטול לפי חוק הגנת הצרכן ההחזר יבוצע בתוך 7 ימי עסקים מיום קבלת הודעת הביטול. בכל מקרה אחר ההחזר יבוצע בתוך 30 ימים מיום קבלת ההודעה.
                </p>
                <p>ההחזר יבוצע באמצעי התשלום שבו שולם הקורס, ככל האפשר.</p>
              </Section>

              <Section id="guarantee" title='6. התחייבות לתוצאה: "לא בנית, לא שילמת"'>
                <p>
                  בקורס "לשלוט ב-Claude Code: מ-0 ל-100" אנחנו מתחייבים: משתתף שסיים את הקורס ולא הצליח לבנות פרויקט עובד יקבל החזר מלא של מחיר הקורס.
                  ההתחייבות באה בנוסף לזכויות הביטול שבסעיף 4, ולא במקומן.
                </p>
                <p><strong>ההתחייבות חלה על משתתף שעמד בכל התנאים האלה:</strong></p>
                <ul className="list-disc ps-5 space-y-2">
                  <li>נכח ב-5 מפגשים לפחות מתוך 6 מפגשי הקורס.</li>
                  <li>ביצע את התרגילים והמשימות שניתנו במהלך הקורס.</li>
                  <li>שילם את מלוא מחיר הקורס.</li>
                  <li>פנה אלינו בכתב בבקשה להחזר בתוך 14 ימים מהמפגש האחרון של הקורס.</li>
                </ul>
                <p>
                  <strong>"פרויקט עובד"</strong> הוא פרויקט שהמשתתף בנה במסגרת הקורס, שפועל ומבצע את הפעולה העיקרית שלשמה נבנה. היקף הפרויקט נקבע יחד עם המרצה
                  במהלך הקורס, בהתאם לרמת המשתתף ולזמן הקורס.
                </p>
                <p>
                  ההחזר יבוצע בתוך 30 ימים מיום קבלת הבקשה. ההתחייבות אינה חלה על מנויים לכלי AI ועל הוצאות אחרות ששולמו לצד שלישי.
                </p>
              </Section>

              <Section id="attendance" title="7. נוכחות והתנהגות">
                <p>הקורס מעשי ומתקדם ממפגש למפגש, ולכן הנוכחות בכל המפגשים חשובה. באחריות המשתתף להשלים חומר ממפגש שהחסיר.</p>
                <p>
                  משתתף שהתנהגותו פוגעת במשתתפים אחרים, בצוות או במהלך התקין של הלימודים, אנחנו רשאים להפסיק את השתתפותו בקורס, לאחר שניתנה לו הזדמנות
                  להשמיע את דבריו. במקרה כזה יוחזר לו החלק היחסי של מחיר הקורס עבור המפגשים שטרם התקיימו.
                </p>
              </Section>

              <Section id="updates" title="8. עדכון התקנון ויצירת קשר">
                <p>אנחנו רשאים לעדכן את התקנון מעת לעת. על כל הרשמה יחול הנוסח שהיה בתוקף במועד ההרשמה.</p>
                <p>
                  לשאלות ולבקשות:{' '}
                  <a href="mailto:info@ortamai.com" dir="ltr" className="underline">info@ortamai.com</a>,{' '}
                  <a href="tel:+972523381822" dir="ltr" className="underline">052-338-1822</a>.
                </p>
              </Section>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
