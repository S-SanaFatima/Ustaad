/*
 * Small GA4 helper for landing-page conversion events.
 * gtag is defined in index.html; GA itself loads on idle, and events queued in
 * dataLayer before that are sent once it loads. Safe to call during SSR (no-op).
 */
export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag !== 'function') return;
  gtag('event', name, { page_path: window.location.pathname, ...params });
}

/*
 * Delegated click tracking: any element inside the handler's container with
 * data-ga-event="…" sends that event, with data-ga-location as `location`.
 */
export function trackDelegatedClick(e: { target: EventTarget | null }, leadSource: string) {
  const el = (e.target as HTMLElement | null)?.closest?.('[data-ga-event]') as HTMLElement | null;
  if (!el) return;
  trackEvent(el.getAttribute('data-ga-event') || 'click', {
    location: el.getAttribute('data-ga-location') || undefined,
    link_url: (el as HTMLAnchorElement).href || undefined,
    lead_source: leadSource,
  });
}
