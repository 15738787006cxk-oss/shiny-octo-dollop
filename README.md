# Marketing Content Manager MVP

A beginner-friendly starter MVP for a web-based Marketing Content Management Tool. It helps marketing teams organize content topics, short-form scripts, creator collaborations, publishing platforms, and campaign status before connecting a real database.

## Product purpose

This product is designed for small marketing teams that need one lightweight workspace to manage:

- Content topics and campaign ideas.
- Video scripts, hooks, and draft status.
- Creator and influencer collaboration details.
- Platform publishing plans for Bilibili, Douyin, Xiaohongshu, and other social channels.
- Campaign progress and tags such as brand story, product seeding, and social issue.

## Tech stack

- [Next.js](https://nextjs.org/) with the App Router.
- TypeScript for typed mock data and reusable components.
- Tailwind CSS for practical, responsive styling.
- Local mock data in `data/mockData.ts` so the MVP can evolve without database setup.

## Getting started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project structure

```text
.
├── app/
│   ├── campaigns/          # Campaign calendar and publishing status page
│   ├── creators/           # Creator and influencer management page
│   ├── ideas/              # Content ideas management page
│   ├── scripts/            # Script library page
│   ├── globals.css         # Tailwind base styles
│   ├── layout.tsx          # App shell with sidebar navigation
│   └── page.tsx            # Homepage dashboard
├── components/
│   ├── ContentCard.tsx     # Reusable idea/script card
│   ├── CreatorCard.tsx     # Reusable creator profile card
│   ├── DataTable.tsx       # Simple table/list component
│   ├── Sidebar.tsx         # Sidebar navigation
│   └── StatusBadge.tsx     # Reusable status label
├── data/
│   └── mockData.ts         # Local JSON-style mock data and TypeScript types
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Current MVP pages

- **Dashboard:** Summary metrics, priority ideas, and upcoming publishing status.
- **Content Ideas:** Topic cards with owners, tags, status, and target platforms.
- **Script Library:** Reusable script hooks and short-form content outlines.
- **Creators & Influencers:** Creator profiles, niches, collaboration status, and platform fit.
- **Campaign Calendar & Status:** Publishing schedule, owners, deliverables, and platform status.

## Expanding the MVP

Good next additions include forms for creating and editing records, local persistence, filters by tag/platform/status, authentication, and eventually a hosted database such as Supabase or Postgres.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned product phases.
