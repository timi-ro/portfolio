import { vCard } from '@/data/card';

// Written out at build time as /card/contact.vcf, the file behind the card's "Save contact" button
export const dynamic = 'force-static';

export function GET() {
  return new Response(vCard(), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="fatemeh-rostami.vcf"',
    },
  });
}
