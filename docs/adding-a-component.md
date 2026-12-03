# Adding a New Component Library

This guide explains how to add a new component to the `bazik` design system as a secondary entry point.

## Overview

Each component module (e.g. `tabs`, `table`, `map`) is a **secondary entry point** of the `bazik` Angular library, powered by [ng-packagr's secondary entry-point support](https://github.com/ng-packagr/ng-packagr/blob/main/docs/secondary-entrypoints.md). ng-packagr auto-discovers them by scanning the library root for nested `ng-package.json` files — no central registry to update.

Consumers can then import each component individually:

```typescript
import { Tabs } from "bazik/tabs";
import { Table } from "bazik/table";
```

## Naming convention

- **File names**: Use the plain component name without prefix (e.g. `button.ts`, `table.html`, `map.scss`)
- **Class names**: Use the plain component name without prefix (e.g. `Button`, `Table`, `Map`)
- **Selectors**: Use the `bzk-` prefix (e.g. `bzk-button`, `bzk-table`, `bzk-map`) — this is the only place the prefix appears

## Step-by-step

### 1. Create the secondary entry-point directory

ng-packagr discovers secondary entry points by their `ng-package.json` file. Create the folder skeleton manually:

```
libs/bazik/<component-name>/
├── ng-package.json
├── README.md
└── src/
    ├── index.ts                          # Public API barrel
    └── lib/
        └── <component-name>/
            ├── <component-name>.ts
            ├── <component-name>.html
            ├── <component-name>.scss
            └── <component-name>.spec.ts
```

The `ng-package.json` file is intentionally minimal — only `entryFile` is required. ng-packagr inherits the rest from the primary entry point (`libs/bazik/ng-package.json`).

```json
{
  "lib": {
    "entryFile": "src/index.ts"
  }
}
```

### 2. Generate the component

Use the Angular CLI scoped to the `bazik` project. The `--path` flag drops the component inside the new secondary entry-point folder:

```bash
npx ng generate component <component-name> \
  --project=bazik \
  --path=libs/bazik/<component-name>/src/lib \
  --prefix=bzk \
  --style=scss \
  --change-detection=OnPush
```

The generator emits files prefixed with the library prefix (`bzk-<component-name>.ts`).

### 3. Export the component

Edit `libs/bazik/<component-name>/src/index.ts` to export the component:

```typescript
export { <ComponentName> } from './lib/<component-name>/<component-name>';
```

### 4. Register a path alias

Add a path alias to the root `tsconfig.json` so the demo app (and any other consumer) can import from `bazik/<component-name>` without going through a build:

```json
{
  "compilerOptions": {
    "paths": {
      "bazik": ["libs/bazik/src/index.ts"],
      "bazik/tabs": ["libs/bazik/tabs/src/index.ts"],
      "bazik/<component-name>": ["libs/bazik/<component-name>/src/index.ts"]
    }
  }
}
```

### 5. Wire the entry point into unit tests

The `@angular/build:unit-test` builder discovers specs by globbing relative to the project's `sourceRoot` (`libs/bazik/src`), **not** the project root. New secondary entry points live outside that directory, so their specs are silently skipped unless you list them explicitly in `angular.json`.

Open `angular.json` and extend the `bazik` `test` target so it covers the new folder. You need to update **both** lists:

```jsonc
"test": {
  "builder": "@angular/build:unit-test",
  "options": {
    "tsConfig": "libs/bazik/tsconfig.spec.json",
    "include": [
      "**/*.spec.ts",
      "../tabs/**/*.spec.ts",
      "../table/**/*.spec.ts",
      "../map/**/*.spec.ts",
      "../<component-name>/**/*.spec.ts"   // ← add this
    ],
    "coverageInclude": [
      "src/**/*.ts",
      "tabs/**/*.ts",
      "table/**/*.ts",
      "map/**/*.ts",
      "<component-name>/**/*.ts"           // ← and this
    ],
    "coverageExclude": [
      "**/*.spec.ts",
      "**/*.stories.ts",
      "**/index.ts",
      "**/public-api.ts"
    ],
    ...
  }
}
```

- The `include` entries use `../` because the glob's base is `libs/bazik/src`.
- The `coverageInclude` entries use no prefix because Vitest's coverage globs are rooted at the workspace project (no `../` needed).
- `coverageExclude` already covers barrels and stories for every entry point — no per-component change required there.

Run `npx ng test bazik` and confirm the new `.spec.ts` files appear in the Vitest output. The component should also show up in `coverage/bazik/lcov.info` afterwards, which is what Sonar consumes via `sonar-project.properties`.

You can have more detail by running `python3 -m http.server 8080 -d coverage/bazik/lcov-report`

### 6. Add a Storybook story

Create `libs/bazik/<component-name>/src/lib/<component-name>/<component-name>.stories.ts`:

```typescript
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { <ComponentName> } from './<component-name>';

const meta: Meta<<ComponentName>> = {
  title: 'Components/<ComponentName>',
  component: <ComponentName>,
};
export default meta;

type Story = StoryObj<<ComponentName>>;

export const Default: Story = {};
```

### 7. Register stories in the Storybook tsconfig

Add the new entry point's stories to `libs/bazik/.storybook/tsconfig.json`:

```json
"../<component-name>/**/*.stories.ts"
```

### 8. Add a demo page

Create `apps/demo/src/app/pages/<component-name>-page/<component-name>-page.ts`:

```typescript
import { Component } from '@angular/core';
import { <ComponentName> } from 'bazik/<component-name>';

@Component({
  imports: [<ComponentName>],
  selector: 'app-<component-name>-page',
  template: `
    <h2><ComponentName> Component</h2>
    <section class="demo-section">
      <bzk-<component-name> />
    </section>
  `,
  styles: [`.demo-section { margin-top: 1rem; padding: 1.5rem; background: #fff; border-radius: 8px; }`],
})
export class <ComponentName>Page {}
```

Add the route in `apps/demo/src/app/app.routes.ts`:

```typescript
{
  path: '<component-name>',
  loadComponent: () =>
    import('./pages/<component-name>-page/<component-name>-page').then(
      (m) => m.<ComponentName>Page,
    ),
},
```

And add a nav item in `apps/demo/src/app/app.ts`:

```typescript
{ label: '<ComponentName>', path: '/<component-name>' },
```

### 9. Verify

```bash
# Build the library (ng-packagr auto-discovers the new entry point)
npx ng build bazik

# Serve the demo app — exercises the new path alias
npx ng serve demo

# Serve Storybook
npx ng run bazik:storybook
```

The build output should contain a new folder `dist/libs/bazik/<component-name>/` with its own `package.json`, FESM bundle, and type definitions.

## Project structure reference

```
bazik/
├── angular.json              # CLI project definitions
├── tsconfig.json             # Root TS config + path aliases for all entry points
├── package.json
├── apps/
│   └── demo/                 # Angular demo app with routing
└── libs/
    └── bazik/               # Primary library (bazik)
        ├── ng-package.json   # Primary entry point ng-packagr config
        ├── src/              # Primary entry point sources
        ├── tabs/             # Secondary entry point → bazik/tabs
        │   ├── ng-package.json
        │   └── src/
        ├── table/            # Secondary entry point → bazik/table
        └── map/              # Secondary entry point → bazik/map
```

## Key commands

| Command                             | Description                          |
| ----------------------------------- | ------------------------------------ |
| `npx ng build bazik`               | Build the library (all entry points) |
| `npx ng build demo`                 | Build the demo app                   |
| `npx ng serve demo`                 | Serve the demo app                   |
| `npx ng run bazik:storybook`       | Serve Storybook                      |
| `npx ng run bazik:build-storybook` | Build static Storybook               |
| `npx ng lint`                       | Lint every project                   |
| `npx ng test`                       | Run unit tests for every project     |

## Publishing

The library is configured as a publishable Angular package. To publish:

```bash
npx ng build bazik --configuration=production
cd dist/libs/bazik
npm publish
```

Consumers install with `npm install bazik` and import secondary entry points as `bazik/tabs`, `bazik/table`, etc.
