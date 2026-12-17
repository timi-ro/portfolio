// Small helpers around gtag, which GoogleAnalytics loads on every page.
// Calls are no-ops when gtag is missing (ad blockers, local dev before the script loads).

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: 'event', name: string, params?: GtagParams) => void;
  }
}

export function trackEvent(name: string, params?: GtagParams) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}

export type ExternalLinkType = 'email' | 'phone' | 'web';

// Says whether a link leaves the site, and how. Internal links and in-page anchors give null.
export function externalLinkType(url: URL, siteHost: string): ExternalLinkType | null {
  if (url.protocol === 'mailto:') return 'email';
  if (url.protocol === 'tel:') return 'phone';
  if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname !== siteHost) return 'web';
  return null;
}
