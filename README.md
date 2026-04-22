# Product Execution Platform MVP

Monorepo scaffold for a priority-first product execution system across PM, Contributor, and Leader personas.

## Apps
- `apps/web`: Next.js App Router UI with persona dashboard surfaces
- `apps/api`: NestJS API with forecast simulation/cascade endpoints
- `packages/shared`: Shared forecast contracts and utilities

## Local dependencies
- PostgreSQL and Redis via `infra/docker/docker-compose.yml`

## Core capabilities included
- Domain schema for products, initiatives, releases, milestones, work items, assignments, snapshots, and audit events
- Forecast engine with capacity-aware calculations and cascade propagation
- PM/Contributor/Leader MVP dashboards with impact preview interactions
- Basic role guard for PM/Leader forecast operations

## Next run steps
1. Install workspace dependencies (`npm install`)
2. Start infra (`docker compose -f infra/docker/docker-compose.yml up -d`)
3. Run Prisma migrations and generate client
4. Start API and web apps
