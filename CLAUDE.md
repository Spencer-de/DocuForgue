# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start Expo dev server (telemetry disabled)
npm run typecheck    # TypeScript check without emit
npm run lint         # Expo lint
npm run build        # typecheck + web export
npm run build:web    # Export static web bundle only
```

No test runner is configured. There are no native build scripts — iOS/Android builds go through Expo Go or EAS.

## Architecture

**DocuForge** is a cross-platform document management app built with Expo + React Native (TypeScript). The stack: Expo Router (file-based routing), Zustand (state), Supabase (auth + DB), TanStack React Query (data fetching), and Lucide React Native (icons).

### Routing (`/app`)

Expo Router v6 with typed routes enabled. Three route groups:

- `(auth)` — unauthenticated flow: splash → signup/login → OTP → profile-setup
- `(tabs)` — main app with 5 bottom tabs: Home (file browser), Convert, Scan, Create, Profile
- `(creator)` — per-format document editors (pdf, docx, xlsx, pptx, txt) — currently all "Coming Soon" placeholders
- `(settings)` — settings page

`app/_layout.tsx` acts as the auth guard, redirecting between `(auth)` and `(tabs)` based on session state.

### State (`/store`)

Four Zustand stores — no context or Redux:

| Store | Responsibility |
|---|---|
| `authStore` | User session, profile, authentication actions |
| `fileStore` | File list, search query, sort (date/name/size/type), filter by type, grid/list view |
| `editorStore` | Editor content, filename, dirty flag, word/char counts, reading time |
| `settingsStore` | Theme, export format, OCR language, notification prefs, storage usage |

### Components (`/components`)

Shared UI primitives: `AppButton` (primary/secondary/destructive/ghost variants + sizes), `AppInput` (label/error/icon), `FileIcon` (type-aware icon), `AvatarCircle` (initials), `PasswordStrengthIndicator`, `LoadingSpinner`, `EmptyState`.

### Theme (`/theme/colors.ts`)

Single source of truth for all design tokens: color palettes (light + dark), spacing scale (`xs`–`2xl`), typography styles (`h1`–`h6`, body, caption, button), and shadow presets. Import from here rather than hardcoding values.

### Path Aliases

`@/*` maps to the project root (configured in `tsconfig.json`). Use `@/components/...`, `@/store/...`, `@/theme/...` for imports.

## Key Patterns

- **Styling:** React Native `StyleSheet` only — no Tailwind or styled-components. Pull constants from `@/theme/colors`.
- **Icons:** Lucide React Native — not Expo vector icons (which are also installed but secondary).
- **Backend:** Supabase is the backend. React Query wraps data fetches but is not yet wired into most screens.
- **No environment file exists** — Supabase credentials need to be configured before backend features work.
- **Prettierrc:** 2-space indent, single quotes, bracket spacing, no trailing commas (default Prettier).
