import Script from 'next/script';
import { ExternalLinkTracker } from './ExternalLinkTracker';

export function GoogleAnalytics() {
  const GA_ID = 'G-Z2FKM0C22E';

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
      <ExternalLinkTracker />
    </>
  );
}