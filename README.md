# SkillMap Automation Console

SkillMap is a portfolio-grade automation and market intelligence console built from a structured local snapshot.

It reuses an anonymized and aggregated RH data export generated from an existing pipeline, but it does not expose the source database and it does not depend live on Elevia or any matching runtime.

## What it demonstrates

- data engineering through deterministic snapshot exports
- local API design over structured JSON contracts
- skill, domain and offer exploration
- webhook and workflow modeling for automation use cases
- visual analytics with a premium internal-console style

## Architecture

This app is intentionally independent from the source product:

- data source: local JSON snapshot in `src/data/`
- API layer: Next.js route handlers under `src/app/api/*`
- UI: App Router pages powered by those local endpoints

No live PostgreSQL connection is used in this app.

## Local API

- `GET /api/overview`
- `GET /api/skills?q=&domain=&limit=`
- `GET /api/offers?skill=&domain=&country=&limit=`
- `GET /api/workflows?status=&type=&limit=`
- `GET /api/webhooks?source=&status=&limit=`
- `GET /api/insights`
- `GET /api/health`

## Notes

- The snapshot is derived from structured RH market data and transformed for demo purposes.
- Workflow, webhook and insight objects are semi-synthetic but traceable to real market entities through `evidence_refs`.
- The app is designed as a standalone console, not as an Elevia feature.
