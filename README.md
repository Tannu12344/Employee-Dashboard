# Employee Dashboard — Phase 1

Project scaffold, tooling, theming, routing, and the app shell (sidebar +
navbar). No data fetching, forms, or charts yet — those are later phases.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · React Router · Zustand ·
TanStack Query · React Hook Form · Zod · Framer Motion · Recharts ·
Lucide React · date-fns

## Getting started

```bash
npm install
npm run dev
```

| Script                | Purpose                              |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Start the Vite dev server             |
| `npm run build`        | Type-check and build for production   |
| `npm run preview`      | Preview the production build locally  |
| `npm run lint`         | Run ESLint                            |
| `npm run lint:fix`     | Run ESLint with autofix               |
| `npm run format`       | Format with Prettier                  |
| `npm run format:check` | Check formatting without writing      |

## Folder structure

```
src/
├── components/
│   └── layout/        # Sidebar, Navbar, ThemeToggle — shell-only components
├── config/
│   └── navigation.ts  # Single source of truth for sidebar nav items
├── layouts/
│   ├── AppLayout.tsx  # Authenticated shell: sidebar + navbar + <Outlet />
│   └── AuthLayout.tsx # Centered layout for /login
├── lib/
│   └── utils.ts        # cn() class-merging helper
├── pages/               # Route-level components (one per route)
├── providers/
│   ├── ThemeProvider.tsx    # Resolves 'system' theme, syncs <html class="dark">
│   ├── QueryProvider.tsx    # TanStack Query client
│   └── AppProviders.tsx     # Composition root
├── router/
│   ├── routes.tsx      # Route table (createBrowserRouter)
│   └── index.tsx        # <RouterProvider />
├── store/
│   ├── useThemeStore.ts # Persisted theme preference
│   └── useUIStore.ts     # Sidebar collapse / mobile drawer state
└── types/
    └── index.ts          # Shared shell + domain types
```

## Path aliases

`@/*` resolves to `src/*`, configured in both `tsconfig.app.json` and
`vite.config.ts` so editor intellisense and the bundler agree.

## Theming

Design tokens are CSS variables in `src/index.css` (light on `:root`, dark
overrides on `.dark`), consumed through `tailwind.config.ts`. A small inline
script in `index.html` applies the persisted theme class before React
hydrates, avoiding a flash of the wrong theme. `ThemeProvider` owns
resolving `'system'` against the OS media query and keeps it in sync live.

## What's intentionally not here yet

- Data fetching / API layer (TanStack Query is wired up, unused so far)
- Forms (React Hook Form + Zod dependencies installed, no forms yet)
- Charts (Recharts installed, Dashboard widgets are placeholders)
- Auth guarding on routes (Login page + AuthLayout exist, no guard logic)

These land in later phases per the brief.
