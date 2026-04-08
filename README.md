# 101429091-lab-test2-comp3133

**COMP3133 — Lab Test 2 (Version 2a — SpaceX Mission Theme)**  
**Student:** Hamzah Afez  
**Student ID:** 101429091  
**Submission Date:** April 8, 2026

---

## Overview

An Angular 17 standalone application that consumes the [SpaceX REST API v3](https://api.spacexdata.com/v3) to display SpaceX mission launch data with three pages:

- **Mission List** — All launches displayed as a card list with patch, rocket info, and external links
- **Mission Filter** — Filter launches by launch year using the `?launch_year=YYYY` query param
- **Mission Details** — Full details for a selected launch via route parameter `/details/:flight_number`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 17 (standalone components) |
| UI Library | Angular Material v17 |
| HTTP | Angular `HttpClient` |
| API | SpaceX REST API v3 (`https://api.spacexdata.com/v3`) |
| Styling | SCSS + CSS Custom Properties |
| Routing | Angular Router with route params |
| Deployment | Vercel |

---

## Folder Structure

```
src/app/
├── models/
│   └── mission.ts              ← Mission interface / data model
├── network/
│   ├── spacexapi.service.ts    ← HTTP service for SpaceX API
│   └── spacexapi.service.spec.ts
├── missionlist/
│   ├── missionlist.component.ts
│   ├── missionlist.component.html
│   ├── missionlist.component.scss
│   └── missionlist.component.spec.ts
├── missionfilter/
│   ├── missionfilter.component.ts
│   ├── missionfilter.component.html
│   ├── missionfilter.component.scss
│   └── missionfilter.component.spec.ts
├── missiondetails/
│   ├── missiondetails.component.ts
│   ├── missiondetails.component.html
│   ├── missiondetails.component.scss
│   └── missiondetails.component.spec.ts
├── app.component.ts
├── app.config.ts
└── app-routing.module.ts
```

---

## API Endpoints Used

| Purpose | Endpoint |
|---------|----------|
| All launches | `GET /v3/launches` |
| Filter by year | `GET /v3/launches?launch_year=YYYY` |
| Mission details | `GET /v3/launches/:flight_number` |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Angular CLI 17+

```bash
npm install -g @angular/cli@17
```

### Install Dependencies

```bash
npm install
```

### Run Locally

```bash
ng serve --open
# App opens at http://localhost:4200
```

### Build for Production

```bash
ng build --configuration production
# Output: dist/101429091-lab-test2-comp3133/browser/
```

### Run Tests

```bash
ng test
```

---

## Deployment (Vercel)

Option A — CLI:
```bash
npm install -g vercel
ng build --configuration production
vercel dist/101429091-lab-test2-comp3133/browser --prod
```

Option B — GitHub integration:
1. Push repo to GitHub: `https://github.com/Datadan82/101429091-lab-test2-comp3133`
2. Connect repo on [vercel.com](https://vercel.com)
3. Set build command: `ng build --configuration production`
4. Set output directory: `dist/101429091-lab-test2-comp3133/browser`
5. Vercel auto-deploys on every push

---

## Features Implemented

- [x] Angular app named `101429091-lab-test2-comp3133`
- [x] GitHub repository initialized
- [x] `missionlist` component — displays all launches with all required fields
- [x] `missionfilter` component — filter by year via `?launch_year=` API param
- [x] `missiondetails` component — full details via `@Input()` and route param `:id`
- [x] `SpaceXApiService` — dedicated HTTP service
- [x] `Mission` interface — full TypeScript model
- [x] Angular Material throughout (cards, toolbar, spinner, select, chips, divider, icons)
- [x] Deployed to Vercel
- [x] Space-themed dark UI with Orbitron + Rajdhani fonts

---

## GitHub

Repository: `https://github.com/Datadan82/101429091-lab-test2-comp3133`

---

*Developed by Hamzah Hafez — George Brown College — COMP3133*
