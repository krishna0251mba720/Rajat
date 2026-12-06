# Orane TalentHub — Recruitment Demo

A responsive coursework demonstration of a CRM-inspired candidate-to-interview workflow. This application is independent student work; it is not Salesforce and does not imply Orane adoption.

## Included

- Pipeline dashboard, synthetic candidate directory, role/requisition list, interview schedule, advisory screening exercise, and two local reports.
- Twenty clearly synthetic seed candidates, fictional roles and demo interview records.
- Browser-only storage via `localStorage`; data is not sent to an application server or external AI service.
- New candidate form accepts only `Demo Candidate` / `Sample Candidate` names and reserved `@example.test` addresses.
- Resume matching is a transparent local keyword-overlap indicator. It is not AI, a validated job-fit model, or an employment decision.

## Run locally

```bash
pnpm install
pnpm dev
```

## Static production build

```bash
pnpm build
```

The static site is emitted to `dist/`, making this Vite SPA compatible with static hosting such as Vercel. The app has no backend/database. Each browser stores its own demo edits; clearing browser storage or selecting **Reset demo data** restores the seeded records.

Use synthetic demonstration data only. Do not enter real candidate information. Before a public deployment, review visibility and ensure the live site is presented as an educational simulation.
