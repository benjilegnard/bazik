# Agent Guide

This file is the entry point for AI agents working in this repository. Read it first to get the lay of the land before exploring further.

## What this repo is

A native Angular CLI workspace that publishes the `bazik` design system. Two projects live in `angular.json`:

- **`bazik`** (library, `libs/bazik/`) — publishable Angular package built with ng-packagr. Exposes a primary entry point plus secondary entry points (`bazik/tabs`, `bazik/table`, `bazik/map`) that ng-packagr discovers automatically via nested `ng-package.json` files.
- **`demo`** (application, `apps/demo/`) — Angular app that imports `bazik` and showcases each component on its own page.

There is **no Nx**. The workspace was migrated to a plain Angular CLI setup. Do not look for `nx.json`, `project.json`, or `@nx/*` packages — they're gone.

## Stack

- Angular 21.2 (`@angular/cli`, `@angular/build` esbuild-based application builder)
- TypeScript 5.9, ES2022 target, strict mode + strict templates
- ng-packagr 21.2 for the library
- Vitest 4 via `@angular/build:unit-test` (no Karma/Jest)
- ESLint 9 flat config with `typescript-eslint` + `angular-eslint`; ng CLI lint via `@angular-eslint/builder:lint`
- Storybook 10.x with `@storybook/angular-vite` (Vite builder, Angular compiled by `@analogjs/vite-plugin-angular`)
- Own design tokens: `libs/bazik/styles/tokens.css` (`--bzk-*` CSS custom properties), shipped as a package asset. No external design system dependency.
- release-it for versioning; an `after:bump` hook syncs `libs/bazik/package.json` with the root version

## Commands

| Command                            | What it does                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------- |
| `npx ng serve demo`                | Dev server for the demo app (default port 4200)                                 |
| `npx ng build bazik`               | Build the library — emits to `dist/libs/bazik/` with all secondary entry points |
| `npx ng build demo`                | Production build of the demo app — emits to `dist/apps/demo/`                   |
| `npx ng test`                      | Run Vitest specs across both projects                                           |
| `npx ng lint`                      | Lint both projects (`--configuration=ci` writes `eslint-report.json`)           |
| `npx ng run bazik:storybook`       | Storybook dev server on port 4400 with bazik tokens loaded                      |
| `npx ng run bazik:build-storybook` | Static Storybook → `dist/storybook/bazik/`                                      |

When unsure about a CLI flag, run `npx ng <command> --help` rather than guessing.

## Layout

```
.
├── angular.json                # CLI projects (demo + bazik)
├── tsconfig.json               # Root TS config + path aliases for bazik & secondaries
├── eslint.config.mjs           # Shared flat config; each project extends it
├── apps/demo/
│   ├── eslint.config.mjs
│   ├── tsconfig.{json,app.json,spec.json}
│   └── src/
└── libs/bazik/
    ├── eslint.config.mjs
    ├── ng-package.json         # primary entry point
    ├── package.json            # published manifest (peer deps live here)
    ├── tsconfig.{json,lib.json,lib.prod.json,spec.json}
    ├── .storybook/
    ├── src/                    # primary entry point
    ├── styles/tokens.css       # --bzk-* design tokens (package asset)
    ├── atoms/                  # secondary → bazik/atoms (button, tile, loader, ...)
    ├── icons/                  # secondary → bazik/icons (bzk-icon)
    ├── menu/                   # secondary → bazik/menu
    ├── tabs/                   # secondary → bazik/tabs
    ├── table/                  # secondary → bazik/table
    └── map/                    # secondary → bazik/map
```

## Conventions to follow

- **Angular 21 idioms**: standalone components only (no `standalone: true` needed — it's the default), signals over `BehaviorSubject` for component state, `inject()` over constructor DI, native control flow (`@if`, `@for`, `@switch`) — no `*ngIf` / `*ngFor`, no `ngClass`/`ngStyle`, OnPush change detection on every component.
- **Selectors & file names** (library): file names and class names use no prefix (`tabs.ts`, `class Tabs`); only the **selector** carries the `bzk-` prefix (`selector: 'bzk-tabs'`). The demo app uses the `app-` prefix instead. The ESLint config enforces both.
- **Path aliases resolve to source**, not to `dist`. The demo app imports `bazik/tabs` straight from `libs/bazik/tabs/src/index.ts` — no library build needed during development. Keep this when adding new secondary entry points (update `tsconfig.json` paths).
- **Library peer deps** live in `libs/bazik/package.json` and are versioned independently from the root. release-it keeps the two in sync via `after:bump`.

## Watch-outs

- **Storybook versions move in lockstep**: keep `storybook`, `@storybook/angular-vite`, and `@storybook/addon-docs` on the same version (currently `^10.6.3`). Mismatching them surfaces an `ERESOLVE` failure at install time.
- **Storybook and path aliases**: `libs/bazik/.storybook/main.ts` sets Vite's native `resolve.tsconfigPaths: true` in `viteFinal` so stories resolve `bazik/*` to source (no `vite-tsconfig-paths` plugin needed). Stories import from `@storybook/angular-vite`, not `@storybook/angular`.
- **Output paths are load-bearing for CI**: `dist/libs/bazik` and `dist/apps/demo` are hard-coded in `.github/workflows/release.yml` (`PACKAGE_DIST_PATH`). Don't switch to default Angular CLI output paths without updating the workflow.
- **Design tokens**: component styles use only `--bzk-*` custom properties, defined in `libs/bazik/styles/tokens.css`. Add any new token there, and don't add hardcoded `var(--x, fallback)` values. Consumers must load `tokens.css`, plus the Inter and Material Symbols Rounded fonts.
- **Tests run with `jsdom`** (set in the spec tsconfigs). Components that touch real DOM APIs may need to provide them explicitly.

## Where to look next

- `docs/adding-a-component.md` — step-by-step for adding a new secondary entry point and its demo page.
- `docs/testing-in-your-app.md` — `npm link` and `npm pack` workflows for testing unreleased library changes in a consumer app.
- `.github/workflows/` — CI pipelines (build-artifact, release).
- `README.md` — user-facing project description and the cross-project factorization notes.
