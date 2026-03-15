# Project Guidelines

## Stack And Scope
- This is a React 18 + TypeScript + Vite frontend with React Router and Tailwind CSS.
- Prefer small, incremental edits that match existing patterns in `src/components`, `src/pages`, and `src/data`.

## Build And Validation
- Package manager: `pnpm` only.
- Install deps: `pnpm install --prefer-offline`
- Dev server: `pnpm dev`
- Lint: `pnpm lint`
- Build (project script): `pnpm build`
- This repo currently has no automated test script. Validate changes with lint plus targeted manual UI checks.

## Windows Notes
- Some package scripts use `rm -rf`, which may fail in Windows PowerShell.
- If `pnpm build` fails in PowerShell, run a PowerShell-safe build:
  - `if (Test-Path node_modules/.vite-temp) { Remove-Item -Recurse -Force node_modules/.vite-temp } ; pnpm exec tsc -b ; pnpm exec vite build`

## Architecture Boundaries
- Routing and top-level layout live in `src/App.tsx` and `src/components/layout/MainLayout.tsx`.
- Route pages live in `src/pages/*Page.tsx`.
- Reusable primitives live in `src/components/ui/*`.
- Shared static banking mock data and domain interfaces live in `src/data/bankingData.ts`.
- Generic utility helpers live in `src/lib/utils.ts`.

## Code Conventions
- Use TypeScript and preserve existing types. Extend interfaces when adding new domain values.
- Prefer named exports for components and utilities, matching existing files.
- Use `@` path alias for imports from `src`.
- Keep styling in Tailwind utility classes. Reuse the `cn()` utility from `src/lib/utils.ts`.
- For reusable UI variants, follow the existing `class-variance-authority` + `forwardRef` pattern used in `src/components/ui/button.tsx`.

## UX And Responsiveness
- Preserve mobile/desktop behavior and breakpoint logic around `lg` in layout components.
- Keep sidebar/header behavior consistent between `src/components/layout/Sidebar.tsx` and `src/components/layout/Header.tsx`.

## Safety Checks For Changes
- Do not add new libraries unless necessary.
- Avoid broad refactors unless requested.
- Keep edits scoped and consistent with the existing design tokens and color variables in `src/index.css`.