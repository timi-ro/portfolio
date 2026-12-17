# Candidates Worker

Takes applications from the hidden `/join` page and adds each one to a Notion database, résumé
attached. It runs on Cloudflare Workers (free tier) because the site itself is static and can't keep
a Notion key secret.

## One-time setup

1. **Notion database.** Create a full-page database (for example "Candidates") with these
   properties, spelled exactly like this:

   | Property | Type |
   |---|---|
   | Name | Title |
   | Email | Email |
   | Role | Select |
   | Location | Text |
   | Link | URL |
   | Résumé | Files & media |
   | Note | Text |
   | Status | Select |
   | English | Checkbox |
   | Istanbul | Checkbox |
   | Consent | Checkbox |

   Role's options must match `ROLES` in `src/index.ts` and the titles in `src/data/openRoles.ts`:
   "Junior Software Engineer – Frontend" and "Junior Software Engineer – AI".

   "Created time" is worth adding too, to see when each application arrived.

2. **Notion integration.** At https://www.notion.so/profile/integrations create an internal
   integration with *Insert content* access. Copy its secret. Then, on the database, open **⋯ →
   Connections** and add the integration.

3. **Deploy the Worker.** From this folder:

   ```bash
   npx wrangler login
   npx wrangler secret put NOTION_TOKEN   # paste the integration secret
   ```

   Put the database ID (the 32-character part of its link) in `NOTION_DATABASE_ID` in
   `wrangler.toml`, then:

   ```bash
   npx wrangler deploy
   ```

   Wrangler prints the Worker's URL, such as `https://candidates.<you>.workers.dev`.

4. **Point the form at it.** Put that URL in `CANDIDATES_ENDPOINT` in `src/data/openRoles.ts`.

## Checking on it

`npx wrangler tail` shows errors live, such as a renamed Notion property or an expired key.
