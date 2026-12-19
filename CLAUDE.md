# Project rules
- Within Reach (B2B sexual wellbeing training for disability services): Next.js App Router + PostgreSQL (separate container). See README.md.
- Agents in `.claude/agents/`: ui-ux-designer (visuals/UX), developer (features/DB/infra), tester (verification).
- **Never deploy** to a server without the owner's explicit approval.
- Be economical with tokens and CI/deploy minutes: small diffs, run only failing tests while fixing, no polling loops.
- Before handing off: `npm run lint`, `npm run build`, `npm run test:e2e -- --trace off`.
