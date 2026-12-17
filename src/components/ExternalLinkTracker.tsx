'use client';

import { useEffect } from 'react';
import { externalLinkType, trackEvent } from '@/lib/analytics';

// One listener for the whole site: every click on a link that leaves it
// (other websites, mailto: and tel:) sends an external_link_click event.
export function ExternalLinkTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link) return;

      let url: URL;
      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return;
      }

      const linkType = externalLinkType(url, window.location.hostname);
      if (!linkType) return;

      trackEvent('external_link_click', {
        link_type: linkType,
        // Leave out the address itself for email and phone links
        link_url: linkType === 'web' ? url.href : url.protocol,
        link_domain: linkType === 'web' ? url.hostname : undefined,
        link_text: (link.getAttribute('aria-label') || link.textContent || '').trim().slice(0, 100),
        page_path: window.location.pathname,
      });
    };

    // Capture phase, so it runs even if a component stops the click from bubbling
    document.addEventListener('click', onClick, true);
    // Middle click (open in new tab) arrives as auxclick
    document.addEventListener('auxclick', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('auxclick', onClick, true);
    };
  }, []);

  return null;
}
