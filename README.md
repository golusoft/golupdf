# GoluPDF — Premium PDF Tools SaaS Platform

A production-ready PDF tools platform built for high-traffic SEO growth, AdSense monetization, and long-term authority building.

## Stack

- **Next.js 15** (App Router, RSC, ISR)
- **TypeScript**, **Tailwind CSS**, **ShadCN UI**, **Framer Motion**
- **Supabase** (analytics + admin storage)
- **pdf-lib** (client-side PDF processing)
- **Vercel**-ready deployment

## Features

- 30+ premium PDF tools, scaling to 300+
- Browser-side processing (low hosting cost)
- Programmatic SEO engine
- Premium dashboard with admin auth (JWT)
- Real analytics (GA4, Search Console, UptimeRobot, Web Vitals)
- Mobile-first, dark/light mode, glassmorphism, framer animations

## Getting Started

```bash
cp .env.example .env.local
# fill in Supabase + admin credentials
npm install
npm run dev
```

Open http://localhost:3000.

## Project Structure

```
src/
├── app/              # Next.js App Router (pages, layouts, API routes)
├── components/       # UI components (ShadCN + custom)
├── lib/              # Utilities, tool registry, PDF engines
├── data/             # Tool definitions, blog posts, programmatic SEO data
└── hooks/            # React hooks
```

## Deployment

Deploy to Vercel — set environment variables from `.env.example`.

## License

MIT — built by Golu Kumar.
