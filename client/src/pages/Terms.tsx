import SEO from '@/components/SEO';

/**
 * Terms and cancellation policy. The landing page's money-back commitment links here.
 * PLACEHOLDER: the official text has not been written yet. Do not send paid traffic
 * to the landing page until this page carries the real policy.
 */
export default function Terms() {
  return (
    <>
      <SEO
        title="תקנון ומדיניות ביטולים"
        description="התקנון ומדיניות הביטולים של קורסי ORTAM AI, כולל תנאי ההתחייבות להחזר כספי."
        canonical="/terms"
        noIndex
      />
      <div dir="rtl" className="min-h-screen">
        <section style={{ background: 'var(--h-dark)' }}>
          <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 md:py-24">
            <h1 className="h-rise font-extrabold text-white leading-[1.05]" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
              תקנון ומדיניות ביטולים
            </h1>
          </div>
        </section>
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="legal-card space-y-6">
              <p>המסמך המלא נמצא בהכנה ויפורסם כאן לפני פתיחת ההרשמה לקורס.</p>
              <p>
                לשאלות על תנאי ההרשמה, הביטול וההחזר הכספי אפשר לפנות אלינו:{' '}
                <a href="mailto:info@ortamai.com" dir="ltr" className="underline">info@ortamai.com</a>,{' '}
                <a href="tel:+972523381822" dir="ltr" className="underline">052-338-1822</a>.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
