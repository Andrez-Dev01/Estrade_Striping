# Estrada Striping — Estrada 2.0

Production business application modernization project for Estrada Striping.

## Project Status

🚧 Estrada 2.0 — Development

The current production website remains active while the new application
is being designed and developed separately.

### Current Production System

- HTML
- CSS
- JavaScript
- GitHub
- Render
- Custom domain

### Target Estrada 2.0 Architecture

GitHub
  ↓
Render
  ↓
Next.js / React / TypeScript
  ↓
Server/API Layer
  ↓
Supabase / PostgreSQL
  ├── Database
  ├── Authentication
  └── Storage

## Project Goal

Evolve the original student-built business website into a production-oriented
business application that supports customers and the business owner.

The project will focus on:

- Modern frontend engineering
- Backend/API development
- Database design
- Authentication
- SEO
- Accessibility
- Performance
- Testing
- CI/CD
- Deployment
- Monitoring
- Real client requirements

## Progress

### Completed

- [x] Original website developed
- [x] Custom domain configured
- [x] Render deployment
- [x] GitHub deployment workflow
- [x] Mobile compatibility
- [x] Client requirements and maintenance
- [x] Initial Estrada 2.0 architecture planning

### In Progress

- [x] Next.js 15 Relume-aligned marketing app in `next-app/`
- [x] Quote API with validation, honeypot, rate limit, Supabase migration
- [x] Staging docs / Render Blueprint (separate from live `master` site)
- [ ] Client requirements discovery (ongoing)
- [ ] Staging deploy + Supabase credentials
- [ ] Consultation scheduling
- [ ] Real admin / auth (beyond `/admin-demo`)
- [ ] Production cutover plan

### Planned

- [ ] Business/admin functionality (live leads)
- [ ] Authentication
- [ ] SEO verification on staging
- [ ] Accessibility / performance pass
- [ ] Testing & CI
- [ ] Monitoring
- [ ] Production migration (only after approval)

## Development Strategy

The original production website will remain untouched while Estrada 2.0
is developed on a separate branch.

### Branch Structure

`master`
→ Current production website (static HTML in repo root)

`estrada-2.0-development`
→ Estrada 2.0 development

### 2.0 app location

The Next.js rebuild lives in [`next-app/`](next-app/):

```bash
cd next-app
npm install
npm run dev
```

Relume project: **Estrada Striping — Website Redesign** (Publish MCP connected).

Staging: see [`docs/STAGING.md`](docs/STAGING.md). Render Blueprint: [`render.yaml`](render.yaml).

Production deployment will not be changed until the new application has
been tested, reviewed, and approved for launch.

## Engineering Principles

1. Build from actual client requirements.
2. Do not add technology solely for resume keywords.
3. Prefer simple architecture when complexity is unnecessary.
4. Preserve the working production system during development.
5. Test before production deployment.
6. Document engineering decisions.
7. Minimize recurring infrastructure costs.
8. Treat the application as a real production system.

## Planned Technology

### Frontend

- React
- Next.js
- TypeScript
- HTML/CSS

### Backend

- Next.js server/API functionality
- PostgreSQL
- Supabase

### Infrastructure

- GitHub
- Render
- Supabase

### Engineering

- Git
- Linux
- Testing
- CI/CD
- Monitoring
- SEO
- Accessibility

## Project Documentation

- Requirements & Architecture
- Client Requirements
- User Stories
- User Workflows
- Database Design
- API Design
- Security
- SEO
- Testing
- Deployment
- Engineering Decisions

## Portfolio Evidence

This project is intended to demonstrate:

- Real client software development
- Requirements gathering
- Production maintenance
- Full-stack development
- Modern frontend engineering
- Backend/API development
- Database design
- Deployment
- CI/CD
- Testing
- SEO
- Accessibility
- Performance engineering

## Original Production System

The original website remains part of the project's history and serves as
the baseline for the Estrada 2.0 modernization.

Estrada 2.0 will be evaluated against the original system rather than
rewritten without documenting what was improved and why.
