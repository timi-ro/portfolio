// Writes the QR code for the virtual business card into public/, as an SVG for slides and print and
// a large PNG for badges or a phone's lock screen. Run with `npm run qr`; only the files it writes
// are published, the qrcode package itself never reaches the site.
import QRCode from 'qrcode';
import { writeFile } from 'node:fs/promises';

const URL = 'https://fatemehrostami.dev/card';
// Black on white with a quiet margin scans most reliably, from paper or a phone screen.
// Level Q still scans with a quarter of the code damaged or glared.
const options = { errorCorrectionLevel: 'Q', margin: 2, color: { dark: '#000000', light: '#ffffff' } };

await writeFile('public/card-qr.svg', await QRCode.toString(URL, { ...options, type: 'svg' }));
await QRCode.toFile('public/card-qr.png', URL, { ...options, width: 1200 });
console.log(`QR code for ${URL} written to public/card-qr.svg and public/card-qr.png`);
