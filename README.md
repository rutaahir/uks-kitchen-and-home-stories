# UKS Interiors

Bespoke luxury kitchens, bedrooms, wardrobes, appliances, and home interiors website for **UKS Interiors** (Ruislip showroom).

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React 19, TanStack Router, Vite)
- **Styling**: Tailwind CSS v4 + custom design tokens in `src/styles.css`
- **Motion**: Motion (`motion/react`) + CSS keyframe first-screen animations
- **Database**: Supabase + Drizzle ORM (`drizzle/`)
- **Testing & Quality**: Vitest, Testing Library, ESLint, Prettier

## Project Structure

```text
├── drizzle/                  # Database schema and SQL migrations
├── public/                   # Static assets (favicon.svg, robots.txt)
├── src/
│   ├── assets/               # Brand imagery and logo metadata
│   ├── components/
│   │   ├── site/             # Shared layout & section components (Header, Footer, Hero, Chrome, Sections, motion)
│   │   └── ui/               # Reusable UI primitives (dialog, sheet, sonner)
│   ├── integrations/
│   │   └── supabase/         # Supabase client, server admin client, auth attacher, types
│   ├── lib/                  # Site copy/data, contact schema & server fn, error handling, utils
│   ├── routes/               # File-based TanStack Router pages
│   └── test/                 # Vitest unit & routing tests
├── supabase/                 # Supabase project config
├── drizzle.config.ts
├── eslint.config.js
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

1. Install dependencies:
   ```sh
   npm install
   ```
2. Ensure `.env` contains your Supabase environment variables (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`).
3. Start the development server:
   ```sh
   npm run dev
   ```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Build production bundle
- `npm run preview` — Preview production build
- `npm run test` — Run Vitest test suite
- `npm run lint` — Run ESLint
- `npm run format` — Format codebase with Prettier
