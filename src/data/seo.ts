import type { Metadata } from 'next';
import { SITE_URL } from '@/data/card';

// Link-preview defaults shared by every page. In Next.js a page that sets its own `openGraph` or
// `twitter` replaces the root layout's object wholesale, so pages build theirs from these helpers
// to keep the image and site name.

export const SITE_NAME = 'Fatemeh Rostami';

export const OG_IMAGE = {
  // Bump ?v= when the image changes so LinkedIn, Slack and X fetch it again
  url: `${SITE_URL}/og-image.jpg?v=3`,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Fatemeh Rostami, Lead Software Engineer',
};

/** Open Graph, Twitter card and canonical tags for one page. `path` is the page's route, e.g. "/card". */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
