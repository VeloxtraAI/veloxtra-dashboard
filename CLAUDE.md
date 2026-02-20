# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Build for production
npm run lint     # Run ESLint
npm start        # Start production server
```

No test framework is configured.

## Architecture

**Next.js 16.1.6 with App Router**, TypeScript 5.9.3, and Tailwind CSS 4.2.0. No backend — all data lives in `localStorage`.

### Route Structure

The `(dashboard)` route group wraps all main pages with a shared sidebar/topbar layout (`src/app/(dashboard)/layout.tsx`). The root `/` redirects to `/dashboard`.

Routes: `/dashboard`, `/units`, `/parts`, `/appointments`

### Data Layer

All CRUD operations go through custom hooks in `src/hooks/`:

- `useLocalStorage` — base persistence primitive; returns `[value, setValue, isInitialized]`
- `useUnits`, `useParts`, `useAppointments` — entity-specific hooks built on top, seeded from `src/lib/mockData.ts` on first load
- `useToast` — toast notification state

**Critical:** The entity hooks return data arrays directly (e.g., `units`, `parts`, `appointments`), not just getter functions. This prevents infinite loops in `useEffect` dependencies. Pages and components access data directly from the hook return values.

```typescript
// CORRECT usage:
const { units, isInitialized } = useUnits();
useEffect(() => {
  // Use units directly
}, [units, isInitialized]); // Stable dependencies

// WRONG - causes infinite loops:
const { getAllUnits } = useUnits();
useEffect(() => {
  const units = getAllUnits(); // Function recreated every render
}, [getAllUnits]); // Unstable dependency
```

The hooks encapsulate all filtering, sorting, and CRUD logic. Pages and components only call hook methods — never touch localStorage directly. **To migrate to an API, only the entity hooks need updating.**

### Types

`src/types/index.ts` defines `BaseEntity` (id, createdAt, updatedAt) and shared interfaces. Entity types (`Unit`, `Part`, `Appointment`) in their own files extend `BaseEntity`. `*FormData` types omit the base fields and are used for create/update operations.

### Styling Conventions

- Use `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional classes.
- Custom semantic color palette defined in `tailwind.config.ts`: `primary`, `success`, `warning`, `danger` (each with shade scale). Use these instead of raw Tailwind colors.
- Status → badge color mappings are centralized in `src/lib/constants.ts` (`STATUS_COLORS`).
- **Tailwind CSS 4.x:** Uses `@tailwindcss/postcss` plugin in `postcss.config.mjs` and `@import "tailwindcss";` syntax in `globals.css` (not `@tailwind` directives).

### UI Components

Reusable primitives are in `src/components/ui/` (Button, Card, Modal, Table, Toast, Badge, Input, Select, Textarea, Loading). Feature-specific components live under `src/components/units/`, `parts/`, `appointments/`.

**Table Component Pattern:**
- `TableHeader` already wraps children in `<thead><tr>`. Do NOT add `<TableRow>` inside `TableHeader`.
- Use `TableHeaderCell` for headers with built-in `px-6 py-3` padding and sort icon support.
- Correct structure: `<Table> → <TableHeader> → <TableHeaderCell>` (NOT `<TableRow>` between Header and HeaderCell).

**Form Components (Input, Select, Textarea):**
- Use React's `useId()` hook for stable ID generation (SSR-compatible).
- Never use `Math.random()` for IDs as it causes hydration mismatches between server and client.

**Select Component:**
- Supports both `options` prop (array of `{value, label}`) and `children` (JSX `<option>` elements).
- `options` prop is optional — can pass children directly.

### Utilities (`src/lib/utils.ts`)

`formatCurrency`, `formatDate`, `formatDateTime`, `formatRelativeTime`, `generateId`, `debounce`, `formatPhoneNumber`, `truncate`, `formatVIN`

### Critical SSR Considerations

- All form components use `useId()` for stable server/client ID generation
- Avoid `Date.now()`, `Math.random()`, or any variable input in component render that changes between server and client
- Use `'use client'` directive for components with browser-only APIs (localStorage, window, etc.)
