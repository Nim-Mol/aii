# Nocturne — intimate wellness storefront

A design-led shop built with Next.js + PostgreSQL, packaged as two containers.

## Signature experience
- **Liquid hero** that drifts and leans toward the pointer; editorial Fraunces typography.
- **Discreet mode**: one switch (or press `D`) hides product names and art and renames the tab to "Notes".
- **Shop by mood** (Solo / Together / Curious / Slow) alongside product types.
- **Generative product art**: abstract sculptural forms per product, until real photography exists.
- Age gate, slide-in bag with free-shipping progress, privacy promises, reduced-motion support.

## Run it
```bash
npm install
npm run dev                 # http://localhost:3000 — works without a DB (uses db/seed/products.json)
```
With the database container:
```bash
cp .env.example .env        # set POSTGRES_PASSWORD
docker compose up -d db     # Postgres only, schema + seed load on first start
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
| `app/` | Pages (home, `/shop`, `/product/[slug]`) and API (`/api/products`, `/api/health`) |
| `components/` | Header, hero, product card/art, bag drawer, providers (cart, discreet mode, age gate) |
| `app/globals.css` | The whole design system (tokens at the top) |
| `db/init/` | SQL run by the Postgres container on first boot |
| `db/seed/products.json` | Catalogue source of truth → `npm run db:seed-sql` |
| `.claude/agents/` | `ui-ux-designer`, `developer`, `tester` sub-agents |
| `e2e/` | Playwright tests (`npm run test:e2e`) |
