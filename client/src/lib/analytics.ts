/**
 * Measurement helpers for the Google tag and the Meta Pixel loaded in index.html.
 * Each does nothing when its tag is missing or blocked, so callers never need to check.
 * Never pass personal details (name, phone, email) as parameters.
 */

type Params = Record<string, string | number>;
type Tags = { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };

const tags = (): Tags => (typeof window === 'undefined' ? {} : (window as unknown as Tags));

/** Sends an event to Google Analytics. */
export function trackEvent(name: string, params: Params = {}) {
  tags().gtag?.('event', name, params);
}

/**
 * A form was submitted successfully. Reported to Google Analytics as generate_lead
 * and to Meta as Lead, so both ad platforms can optimise for enquiries.
 */
export function trackLead(params: Params = {}) {
  trackEvent('generate_lead', params);
  tags().fbq?.('track', 'Lead', params.course ? { content_name: String(params.course) } : {});
}
