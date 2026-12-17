// Receives applications from the hidden /join page and files each one in a Notion database,
// résumé attached. It runs on Cloudflare Workers so the Notion key never reaches the browser.

interface Env {
  NOTION_TOKEN: string; // secret: wrangler secret put NOTION_TOKEN
  NOTION_DATABASE_ID: string;
  ALLOWED_ORIGINS: string; // comma-separated, e.g. https://fatemehrostami.dev,http://localhost:3000
}

const NOTION = 'https://api.notion.com/v1';
const NOTION_VERSION = '2022-06-28';
const MAX_FILE_BYTES = 5 * 1024 * 1024; // Notion's per-file limit on free workspaces
const FILE_TYPES: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};
// The tracks on the /join page. Must match the Role options in Notion and the titles in
// src/data/openRoles.ts, so stray values can't add options to the database.
const ROLES = ['Junior Software Engineer – Frontend', 'Junior Software Engineer – AI'];
// Notion caps each piece of rich text at 2,000 characters
const text = (value: string, max = 2000) => [{ type: 'text', text: { content: value.slice(0, max) } }];

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin') ?? '';
    const allowed = env.ALLOWED_ORIGINS.split(',').map((o) => o.trim());
    const cors: Record<string, string> = allowed.includes(origin)
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', Vary: 'Origin' }
      : {};
    const reply = (status: number, body: object) =>
      new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...cors } });

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return reply(405, { error: 'Method not allowed' });
    if (!cors['Access-Control-Allow-Origin']) return reply(403, { error: 'Origin not allowed' });

    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return reply(400, { error: 'Expected a form submission' });
    }
    const field = (name: string) => String(form.get(name) ?? '').trim();

    // Honeypot: people never see this field, so anything in it came from a bot. Pretend it worked.
    if (field('website')) return reply(200, { ok: true });

    const name = field('name');
    const email = field('email');
    const location = field('location');
    const link = field('link');
    const note = field('message');
    const role = field('role');
    const file = form.get('resume');

    if (!name || name.length > 100) return reply(400, { error: 'Please enter your name.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, { error: 'Please enter a valid email.' });
    if (!location) return reply(400, { error: 'Please tell us where you are based.' });
    if (!link) return reply(400, { error: 'Please add a LinkedIn, GitHub or portfolio link.' });
    if (!/^https?:\/\//i.test(link)) return reply(400, { error: 'Links should start with https://' });
    if (note.length < 30) return reply(400, { error: 'Please tell us a bit about yourself, in at least 30 characters.' });
    if (!ROLES.includes(role)) return reply(400, { error: 'Please choose a track.' });
    if (field('english') !== 'yes') return reply(400, { error: 'Please confirm you’re comfortable working in English.' });
    if (field('istanbul') !== 'yes')
      return reply(400, { error: 'Please confirm you live in Istanbul and can meet the team every two weeks.' });
    if (field('consent') !== 'yes') return reply(400, { error: 'Please agree to how your details are used.' });
    if (!(file instanceof File) || file.size === 0) return reply(400, { error: 'Please attach your résumé.' });
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    if (!FILE_TYPES[ext]) return reply(400, { error: 'Please attach a PDF or Word document.' });
    if (file.size > MAX_FILE_BYTES) return reply(400, { error: 'Please keep the file under 5 MB.' });

    const notion = (path: string, init: RequestInit) =>
      fetch(`${NOTION}${path}`, {
        ...init,
        headers: { Authorization: `Bearer ${env.NOTION_TOKEN}`, 'Notion-Version': NOTION_VERSION, ...init.headers },
      });

    try {
      // 1. Upload the résumé to Notion
      const safeName = `${name.replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'candidate'} - resume.${ext}`;
      const created = await notion('/file_uploads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: safeName, content_type: FILE_TYPES[ext] }),
      });
      if (!created.ok) throw new Error(`file_uploads: ${created.status} ${await created.text()}`);
      const { id: uploadId } = (await created.json()) as { id: string };

      const upload = new FormData();
      upload.append('file', new File([await file.arrayBuffer()], safeName, { type: FILE_TYPES[ext] }));
      const sent = await notion(`/file_uploads/${uploadId}/send`, { method: 'POST', body: upload });
      if (!sent.ok) throw new Error(`file_uploads/send: ${sent.status} ${await sent.text()}`);

      // 2. Add the candidate to the database, with the résumé attached
      const properties: Record<string, unknown> = {
        Name: { title: text(name, 100) },
        Email: { email },
        Role: { select: { name: role } },
        Location: { rich_text: text(location, 100) },
        Résumé: { files: [{ type: 'file_upload', file_upload: { id: uploadId }, name: safeName }] },
        Status: { select: { name: 'New' } },
        // All three are required above, so a saved application has every one of them confirmed
        English: { checkbox: true },
        Istanbul: { checkbox: true },
        Consent: { checkbox: true },
      };
      properties.Link = { url: link.slice(0, 2000) };
      properties.Note = { rich_text: text(note) };

      const page = await notion('/pages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ parent: { database_id: env.NOTION_DATABASE_ID }, properties }),
      });
      if (!page.ok) throw new Error(`pages: ${page.status} ${await page.text()}`);

      return reply(200, { ok: true });
    } catch (err) {
      // Shows up in `wrangler tail` and the Cloudflare dashboard, never to the candidate
      console.error(err);
      return reply(502, { error: 'Your application couldn’t be saved. Please try again in a moment.' });
    }
  },
};

export default worker;
