# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

This project uses npm (`package-lock.json`), so use `npx`, not `bunx`.

```bash
npx expo start      # dev server (needs .env.local, see below)
npx tsc --noEmit    # typecheck
npx expo lint       # lint (one pre-existing error in src/hooks/use-color-scheme.web.ts)
```

There is no test setup. There is no Prettier config either: match the existing style (single quotes, trailing commas, 80 columns), e.g. `npx prettier --single-quote --check <file>`.

`.env.local` needs `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` (the app throws on start without it) and `EXPO_PUBLIC_API_URL`. A phone can't reach `localhost`, so the API URL is usually an HTTPS tunnel.

## Architecture

Dayline is a health log app: users record urine and stool logs and see them on a home timeline. The backend is an ASP.NET API in a sibling repo, `../../backend/Dayline.Api` (models in `src/Dayline.Api/Models`, request/response shapes in `Dtos`). Check it when a field, enum or endpoint is unclear.

### App shell (`src/app/_layout.tsx`)
`ClerkProvider` → `QueryClientProvider` → a root `Stack` with `Stack.Protected` guards: signed-in users get `(tabs)` and the `log/...` screens, signed-out users get `(auth)`. Every `log/...` screen needs its own `Stack.Screen` entry there to get a header. `PortalHost` is mounted here; the `Select` dropdowns render into it.

### Data flow
- `src/lib/api.ts`: one axios instance. A request interceptor adds the Clerk session token as `Authorization: Bearer`. One function per endpoint (`/api/UrineLog`, `/api/StoolLog`, `/api/Timeline`).
- `src/hooks/use-*.ts`: one TanStack Query hook per call. Query keys: `['timeline-logs', userId, from, to]`, `['urine-log', id]`, `['stool-log', id]`. Add/update mutations invalidate `['timeline-logs']` so Home refreshes, and update mutations also `setQueryData` the detail key.
- `src/Types/Types.ts`: API types and the shared value lists (`urineColors`, `severities`, `bristolStoolTypes`). The folder is capital `Types` and imports use `@/Types/Types`; keep that casing (macOS hides case mistakes, EAS Linux builds don't).

### Enums are strings
The backend uses `JsonStringEnumConverter`, so enums travel as their names: `"Moderate"`, `"Pale Yellow"`, `"SmoothSausage"`. The lists in `Types.ts` must match the backend enum names exactly. Timeline `type` is lowercase `"urine"` / `"stool"`.

### Log screens
- Each log type has a form component (`src/components/UrineLogForm.tsx`, `StoolLogForm.tsx`): react-hook-form + zod schema, with a `readOnly` prop.
- A create screen renders the form. The `[id]` detail screen renders the same form read-only, with an Edit/Cancel header button. Changing the form's `key` resets it, so Cancel brings back the saved values.
- Routes: `log/urine/new`, `log/urine/[id]`, `log/stoolLog/CreateStoolLog`, `log/stoolLog/[id]`.

### Home timeline (`src/app/(tabs)/index.tsx`)
- Home owns the filter state (`useState`) and passes it to `src/components/TimelineFiltersBar.tsx`, which only displays the filters and reports changes.
- Only the date range goes to the API (`from`/`to`, both optional; the backend defaults to the last 7 days and rejects ranges over 90 days). Type, color, difficulty, pain level and blood seen are filtered in the app by `applyTimelineFilters` in `src/lib/timeline-filters.ts`.
- `keepPreviousData` keeps the old rows on screen while a new range loads, so `isPending` is only true on the first load.

### UI
- `src/components/ui/` holds shadcn-style react-native-reusables components (`components.json`) built on `@rn-primitives`, styled with NativeWind classes. Merge classes with `cn` (`src/lib/utils.ts`, uses tailwind-merge).
- `sm:` classes are a 640px screen breakpoint, so they don't apply on phones.
- Dates: use `date-fns` for date maths and display formatting, and `toISOString()` (UTC with `Z`) for values sent to the API. Pickers use `DateTimePicker` from `@expo/ui/community/datetime-picker` with `presentation="dialog"`.
- The React Compiler is on (`app.json` `experiments.reactCompiler`), so manual `useMemo`/`useCallback` is optional.
