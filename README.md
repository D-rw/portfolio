# D.RW — Portfolio

Personal portfolio of Carlo Andrew Mallari — IT Consultant and Full-Stack Engineer based in Dubai. Built with Next.js App Router, Tailwind CSS v4, and Motion.

## Stack

- **Framework** — Next.js 16 (App Router)
- **Styling** — Tailwind CSS v4 with OKLCH design tokens
- **Animation** — Motion (formerly Framer Motion)
- **Fonts** — Barlow Condensed (display) + Hanken Grotesk (body)
- **Icons** — react-icons
- **Theme** — next-themes (system-aware light/dark, no flash)
- **Language** — TypeScript

## Pages

| Route | Description |
|---|---|
| `/` | Hero, selected work, intro, contact CTA |
| `/projects` | Full project list with category filtering |
| `/about` | Bio, skills, experience timeline |
| `/contact` | Email, LinkedIn, GitHub links |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All content lives in [`lib/data.ts`](./lib/data.ts) — projects, skills, and experience. Update that file to change what's displayed across the site.

## Design

Design context and principles are documented in [`.impeccable.md`](./.impeccable.md).
