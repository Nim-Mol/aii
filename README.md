# Within Reach — sexual wellbeing training for disability services

B2B site for a service that trains disability and care organisations, and educates the people they support, on relationships, consent, intimacy aids and sexual wellbeing. Built with Next.js + PostgreSQL, packaged as two containers. "Within Reach" is a placeholder name.

## Highlights
- **Accessibility first**: Reading options on every page (3 text sizes, high contrast, reading spacing, stop animations), Atkinson Hyperlegible + Lexend fonts, WCAG 2.2 AA colours, keyboard and screen-reader friendly, accessible form errors.
- **Services** grouped by buyer: staff, leadership, people supported. Each has outcomes, inclusions, format and pricing.
- **Articles**: plain-language guidance with topic filters.
- **Contact / proposal form** stored in the `enquiries` table.

## Run it
```bash
npm install
npm run dev                 # http://localhost:3000 — works without a DB (uses db/seed/*.json)
```
With the database container:
```bash
cp .env.example .env        # set POSTGRES_PASSWORD
docker compose up -d db     # Postgres only; schema + seed load on first start
DATABASE_URL=postgres://nocturne:<password>@localhost:5432/nocturne npm run dev
```
Full stack on a server (web + db containers):
```bash
docker compose up -d --build        # web on :3000, health at /api/health
docker compose --profile tools up -d adminer   # optional DB browser on 127.0.0.1:8080
```

## Layout
| Path | What |
|---|---|
| `app/` | Pages (home, `/services`, `/articles`, `/contact`, `/accessibility`) and API (`/api/enquiries`, `/api/health`) |
| `components/` | Header + Reading options, cards, enquiry form, preferences provider |
| `app/globals.css` | The whole design system (tokens at the top) |
| `db/init/` | SQL run by the Postgres container on first boot |
| `db/seed/*.json` | Packages and articles → `npm run db:seed-sql` |
| `.claude/agents/` | `ui-ux-designer`, `developer`, `tester` sub-agents |
| `e2e/` | Playwright tests (`npm run test:e2e`) |
| `scripts/build-preview.mjs` | Snapshots the running app into one HTML file for review |
