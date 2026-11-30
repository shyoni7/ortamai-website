/**
 * Sends an event to Google Analytics through the Google tag loaded in index.html.
 * Does nothing when the tag is missing or blocked, so callers never need to check.
 * Never pass personal details (name, phone, email) as parameters.
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.('event', name, params);
}
